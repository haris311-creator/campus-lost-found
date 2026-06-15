from rest_framework import generics
from .models import LostFoundItem
from .serializers import ItemSerializer

# Saare items dikhane ke liye (READ)
class ItemListCreateView(generics.ListCreateAPIView):
    queryset = LostFoundItem.objects.all().order_by('-created_at')
    serializer_class = ItemSerializer

# Ek specific item ko update karne ke liye (UPDATE)
class ItemDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = LostFoundItem.objects.all()
    serializer_class = ItemSerializer