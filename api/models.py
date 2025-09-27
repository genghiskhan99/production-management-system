from django.db import models
from django.utils import timezone

class Supplier(models.Model):
    """Represents a supplier of raw materials."""
    name = models.CharField(max_length=200, unique=True)
    contact_info = models.TextField(blank=True)

    def __str__(self):
        return self.name
    
    class Meta:
        verbose_name = "Supplier"
        verbose_name_plural = "Suppliers"
        ordering = ['name']

class RawMaterial(models.Model):
    """Represents an item in the raw material inventory."""
    name = models.CharField(
        max_length=255,
        unique=True,
        help_text="The unique name of the raw material (e.g., 'Epoxy Resin A')."
    )
    
    current_stock = models.PositiveIntegerField(
        default=0,
        help_text="The current quantity in stock, measured in the standard unit."
    )
    
    unit_of_measure = models.CharField(
        max_length=50,
        default='units',
        help_text="The standard unit for this material (e.g., 'kg', 'liters', 'units')."
    )

    reorder_point = models.PositiveIntegerField(
        default=100,
        help_text="The stock level at which a new order should be placed."
    )
    
    unit_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0.00,
        help_text="The cost per unit of the raw material, used for 'Total Inventory Value' KPI."
    )

    last_updated = models.DateTimeField(
        auto_now=True,
        help_text="Timestamp of the last update to this inventory item."
    )

    def __str__(self):
        return f"{self.name} ({self.current_stock} {self.unit_of_measure})"

    class Meta:
        verbose_name = "Raw Material"
        verbose_name_plural = "Raw Materials"
        ordering = ['name']

class PurchaseOrder(models.Model):
    """Represents a single purchase of raw materials from a supplier."""
    material = models.ForeignKey(RawMaterial, on_delete=models.CASCADE)
    supplier = models.ForeignKey(Supplier, on_delete=models.SET_NULL, null=True, blank=True)
    quantity = models.PositiveIntegerField()
    cost = models.DecimalField(max_digits=10, decimal_places=2)
    order_date = models.DateTimeField(default=timezone.now)
    status = models.CharField(
        max_length=20,
        choices=[('Pending', 'Pending'), ('Shipped', 'Shipped'), ('Completed', 'Completed')],
        default='Pending'
    )

    def __str__(self):
        return f"{self.quantity} of {self.material.name} from {self.supplier.name}"

    class Meta:
        verbose_name = "Purchase Order"
        verbose_name_plural = "Purchase Orders"
        ordering = ['-order_date']

class ProductionRun(models.Model):
    """Represents a single production run, logging inputs, outputs, and defects."""
    run_date = models.DateField(
        default=timezone.now,
        help_text="The date the production run was executed."
    )
    
    raw_materials_in = models.PositiveIntegerField(
        help_text="Total units of raw materials that went into the production run."
    )

    finished_goods_out = models.PositiveIntegerField(
        help_text="Total units of acceptable finished goods produced."
    )
    
    defective_units = models.PositiveIntegerField(
        default=0,
        help_text="Total units of defective or scrapped goods produced."
    )

    notes = models.TextField(
        blank=True,
        null=True,
        help_text="Optional notes for the production run, e.g., to explain a high leakage rate."
    )

    @property
    def variance(self):
        """Calculates the unexplained loss (leakage) during the run."""
        return self.raw_materials_in - (self.finished_goods_out + self.defective_units)

    def __str__(self):
        return f"Production Run on {self.run_date.strftime('%Y-%m-%d')}"

    class Meta:
        verbose_name = "Production Run"
        verbose_name_plural = "Production Runs"
        ordering = ['-run_date']

