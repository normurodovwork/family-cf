from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0006_alter_aboutimage_options_alter_coach_options_and_more'),
    ]

    operations = [
        migrations.AlterField(
            model_name='contactapplication',
            name='phone',
            field=models.CharField(blank=True, max_length=50, null=True),
        ),
    ]
