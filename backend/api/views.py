import os
import json
from datetime import datetime
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework import status
from django.conf import settings
from .parser import parse_sheet


DATA_FILE = os.path.join(settings.UPLOAD_DIR, 'data.json')


def save_data(records):
    with open(DATA_FILE, 'w') as f:
        json.dump(records, f)


def load_data():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return []


class UploadView(APIView):
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        file = request.FILES.get('file')
        if not file:
            return Response({'error': 'No file uploaded'}, status=400)

        ext = os.path.splitext(file.name)[1].lower()
        if ext not in ('.csv', '.xlsx', '.xls'):
            return Response({'error': 'Unsupported file type. Use .csv, .xlsx, or .xls'}, status=400)

        file_path = os.path.join(settings.UPLOAD_DIR, file.name)
        with open(file_path, 'wb+') as f:
            for chunk in file.chunks():
                f.write(chunk)

        try:
            records = parse_sheet(file_path)
            save_data(records)
            return Response({
                'message': f'File processed. {len(records)} records found.',
                'total_records': len(records),
                'income_count': sum(1 for r in records if r['type'] == 'income'),
                'expense_count': sum(1 for r in records if r['type'] == 'expense'),
                'filename': file.name,
            })
        except Exception as e:
            return Response({'error': str(e)}, status=500)


class DataView(APIView):
    def get(self, request):
        records = load_data()

        total_salary = sum(r['amount'] for r in records if r['type'] == 'income')
        total_expense = sum(r['amount'] for r in records if r['type'] == 'expense')
        total_savings = total_salary - total_expense

        monthly = {}
        for r in records:
            key = r.get('month', '')
            year = r.get('year', 0)
            mk = f"{year}-{key}"
            if mk not in monthly:
                monthly[mk] = {'month': key, 'year': year, 'salary': 0, 'expense': 0}
            if r['type'] == 'income':
                monthly[mk]['salary'] += r['amount']
            else:
                monthly[mk]['expense'] += r['amount']

        monthly_summary = []
        for mk, v in sorted(monthly.items()):
            monthly_summary.append({
                'month': v['month'],
                'year': v['year'],
                'salary': v['salary'],
                'expense': v['expense'],
                'savings': v['salary'] - v['expense'],
            })

        yearly = {}
        for r in records:
            y = r.get('year', 0)
            if y not in yearly:
                yearly[y] = {'year': y, 'salary': 0, 'expense': 0}
            if r['type'] == 'income':
                yearly[y]['salary'] += r['amount']
            else:
                yearly[y]['expense'] += r['amount']

        yearly_summary = []
        for y, v in sorted(yearly.items()):
            yearly_summary.append({
                'year': v['year'],
                'salary': v['salary'],
                'expense': v['expense'],
                'savings': v['salary'] - v['expense'],
            })

        categories = {}
        for r in records:
            if r['type'] == 'expense':
                cat = r.get('category', 'Other')
                categories[cat] = categories.get(cat, 0) + r['amount']

        monthly_expenses = {}
        for r in records:
            if r['type'] == 'expense':
                mk = f"{r.get('year', 0)}-{r.get('month', '')}"
                monthly_expenses[mk] = monthly_expenses.get(mk, 0) + r['amount']

        return Response({
            'records': records,
            'summary': {
                'total_salary': total_salary,
                'total_expense': total_expense,
                'total_savings': total_savings,
                'total_records': len(records),
            },
            'monthly_summary': monthly_summary,
            'yearly_summary': yearly_summary,
            'categories': categories,
            'monthly_expenses': monthly_expenses,
        })
