from django.contrib import admin
from .models import RawMaterial, Supplier, PurchaseOrder, ProductionRun

# Register your new production-focused models here.
admin.site.register(RawMaterial)
admin.site.register(Supplier)
admin.site.register(PurchaseOrder)
admin.site.register(ProductionRun)

