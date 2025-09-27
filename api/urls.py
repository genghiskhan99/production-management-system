from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    RawMaterialInventoryViewSet,
    ProductionRunViewSet,
    DashboardKPIView
)

# Create a router and register our viewsets with it.
router = DefaultRouter()
router.register(r'raw-material-inventory', RawMaterialInventoryViewSet, basename='rawmaterial')
router.register(r'production-runs', ProductionRunViewSet, basename='productionrun')

# The API URLs are now determined automatically by the router.
urlpatterns = [
    path('', include(router.urls)),
    path('kpis/', DashboardKPIView.as_view(), name='dashboard-kpis'),
]
