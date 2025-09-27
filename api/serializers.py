from rest_framework import serializers
from .models import RawMaterial, ProductionRun

class RawMaterialSerializer(serializers.ModelSerializer):
    """
    Serializer for the RawMaterial model.
    """
    class Meta:
        model = RawMaterial
        fields = ['id', 'name', 'current_stock', 'reorder_point', 'unit_of_measure', 'unit_price', 'last_updated']

class ProductionRunSerializer(serializers.ModelSerializer):
    """
    Serializer for the ProductionRun model.
    """
    # The 'variance' is a read-only property on the model, so we declare it here.
    variance = serializers.IntegerField(read_only=True)

    class Meta:
        model = ProductionRun
        fields = [
            'id',
            'run_date',
            'raw_materials_in',
            'finished_goods_out',
            'defective_units',
            'variance', # Include the calculated variance
            'notes'
        ]