from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum, F
from django.utils import timezone
from .models import RawMaterial, ProductionRun
from .serializers import RawMaterialSerializer, ProductionRunSerializer

class RawMaterialInventoryViewSet(viewsets.ModelViewSet):
    """
    API endpoint for viewing and editing Raw Material inventory.
    Corresponds to: /api/raw-material-inventory/
    """
    queryset = RawMaterial.objects.all()
    serializer_class = RawMaterialSerializer

class ProductionRunViewSet(viewsets.ModelViewSet):
    """
    API endpoint for viewing and creating Production Runs.
    Corresponds to: /api/production-runs/
    """
    queryset = ProductionRun.objects.all().order_by('-run_date')[:10] # Get 10 most recent
    serializer_class = ProductionRunSerializer

class DashboardKPIView(APIView):
    """
    A read-only endpoint that provides calculated KPI data for the dashboard.
    Corresponds to: /api/kpis/
    """
    def get(self, request, format=None):
        # 1. Total Inventory Value KPI
        inventory_value = RawMaterial.objects.aggregate(
            total_value=Sum(F('current_stock') * F('unit_price'))
        )['total_value'] or 0

        # 2. Production This Month KPI
        today = timezone.now().date()
        first_day_of_month = today.replace(day=1)
        production_this_month = ProductionRun.objects.filter(
            run_date__gte=first_day_of_month
        ).aggregate(total_output=Sum('finished_goods_out'))['total_output'] or 0

        # 3. Overall Leakage Rate KPI
        total_in = ProductionRun.objects.aggregate(total=Sum('raw_materials_in'))['total'] or 0
        total_out = ProductionRun.objects.aggregate(total=Sum('finished_goods_out'))['total'] or 0
        total_defective = ProductionRun.objects.aggregate(total=Sum('defective_units'))['total'] or 0
        
        leakage_rate = 0
        if total_in > 0:
            total_accounted_for = total_out + total_defective
            leakage = total_in - total_accounted_for
            leakage_rate = round((leakage / total_in) * 100, 2) if leakage > 0 else 0

        # 4. Items Below Re-order Point KPI
        low_stock_items_count = RawMaterial.objects.filter(current_stock__lt=F('reorder_point')).count()

        # Consolidate data into the structure the frontend expects
        data = {
            "inventoryValue": {
                "currentValue": float(inventory_value),
                "units": "USD"
            },
            "productionThisMonth": {
                "currentValue": production_this_month,
                "units": "Units"
            },
            "overallLeakageRate": {
                "currentValue": leakage_rate,
                "units": "Percentage"
            },
            "lowStockItems": {
                "currentValue": low_stock_items_count,
                "units": "Items"
            }
        }
        
        return Response(data, status=status.HTTP_200_OK)
