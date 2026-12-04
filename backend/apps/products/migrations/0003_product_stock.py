from django.db import migrations, models


def ensure_stock_column(apps, schema_editor):
    """Add stock where missing, while preserving the existing Render column."""
    Product = apps.get_model('products', 'Product')
    table_name = Product._meta.db_table

    with schema_editor.connection.cursor() as cursor:
        existing_columns = {
            column.name
            for column in schema_editor.connection.introspection.get_table_description(
                cursor,
                table_name,
            )
        }

    if 'stock' in existing_columns:
        return

    stock_field = models.PositiveIntegerField(default=0)
    stock_field.set_attributes_from_name('stock')
    stock_field.model = Product
    schema_editor.add_field(Product, stock_field)


class Migration(migrations.Migration):
    dependencies = [
        ('products', '0002_product_price'),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            database_operations=[
                migrations.RunPython(ensure_stock_column, migrations.RunPython.noop),
            ],
            state_operations=[
                migrations.AddField(
                    model_name='product',
                    name='stock',
                    field=models.PositiveIntegerField(default=0),
                ),
            ],
        ),
    ]
