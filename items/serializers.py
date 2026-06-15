from rest_framework import serializers
from .models import LostFoundItem

class ItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = LostFoundItem
        fields = '__all__' # Saare fields API ke zariye bhej do