from django.shortcuts import render
from django.core.cache import cache

from rest_framework.views import APIView
from rest_framework import status
from rest_framework.response import Response
from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import BasePermission, IsAuthenticated

from .models import Task
from .serializers import TaskSerializer, RegisterSerializer


# =========================
# TEMPLATE VIEW (HTML PAGE)
# =========================
def register_page(request):
    return render(request, "register.html")


# =========================
# PERMISSION CLASS
# =========================
class IsOwnerOrAdmin(BasePermission):

    def has_object_permission(self, request, view, obj):
        return request.user.is_staff or obj.user == request.user


# =========================
# TASK VIEWSET
# =========================
class TaskViewSet(ModelViewSet):

    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated, IsOwnerOrAdmin]

    def get_queryset(self):
        if self.request.user.is_staff:
            return Task.objects.all()
        return Task.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
        cache.delete(f"tasks_{self.request.user.id}")

    def perform_update(self, serializer):
        serializer.save()
        cache.delete(f"tasks_{self.request.user.id}")

    def perform_destroy(self, instance):
        user_id = instance.user.id
        instance.delete()
        cache.delete(f"tasks_{user_id}")

    def list(self, request, *args, **kwargs):

        cache_key = f"tasks_{request.user.id}"

        cached_data = cache.get(cache_key)
        if cached_data:
            return Response(cached_data)

        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)

        cache.set(cache_key, serializer.data, timeout=60)

        return Response(serializer.data)


# =========================
# REGISTER API
# =========================
class RegisterView(APIView):

    authentication_classes = []   # public endpoint
    permission_classes = []       # allow anyone

    def post(self, request):

        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "User registered successfully"},
                status=status.HTTP_201_CREATED
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)