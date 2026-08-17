from django.shortcuts import render

def index(request):
    """
    Renders the unified Sweepkart E-commerce Storefront and Admin Dashboard.
    """
    return render(request, 'store/index.html')
