from django.db import models

class LostFoundItem(models.Model):
    CATEGORY_CHOICES = [
        ('Lost', 'Lost'),
        ('Found', 'Found'),
    ]

    title = models.CharField(max_length=100)
    description = models.TextField()
    category = models.CharField(max_length=10, choices=CATEGORY_CHOICES)
    contact_info = models.CharField(max_length=100)
    # Image field: Yeh baad mein Azure Blob Storage ki taraf point karega
    image = models.ImageField(upload_to='items/', blank=True, null=True) 
    created_at = models.DateTimeField(auto_now_add=True)
    is_resolved = models.BooleanField(default=False)

    def __str__(self):
        return self.title