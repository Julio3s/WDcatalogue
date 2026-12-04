from django.db import migrations, models


def ensure_price_column(apps, schema_editor):
    """Add price where missing, while preserving the existing Render column."""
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

    if 'price' in existing_columns:
        return

    price_field = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )
    price_field.set_attributes_from_name('price')
    price_field.model = Product
    schema_editor.add_field(Product, price_field)


class Migration(migrations.Migration):
    dependencies = [
        ('products', '0001_initial'),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            database_operations=[
                migrations.RunPython(ensure_price_column, migrations.RunPython.noop),
            ],
            state_operations=[
                migrations.AddField(
                    model_name='product',
                    name='price',
                    field=models.DecimalField(
                        decimal_places=2,
                        default=0,
                        max_digits=12,
                    ),
                ),
            ],
        ),
    ]
