import pandas as pd
import os
from datetime import datetime


def parse_sheet(file_path):
    ext = os.path.splitext(file_path)[1].lower()

    if ext == '.csv':
        df = pd.read_csv(file_path)
    elif ext in ('.xlsx', '.xls'):
        df = pd.read_excel(file_path, sheet_name=None)
        if isinstance(df, dict):
            combined = []
            for name, sheet in df.items():
                sheet['_sheet'] = name
                combined.append(sheet)
            df = pd.concat(combined, ignore_index=True)
    else:
        return []

    df.columns = [str(c).strip() for c in df.columns]
    records = []

    for _, row in df.iterrows():
        date_val = ''
        salary = 0
        expense_name = ''
        amount = 0
        note = ''

        for col in df.columns:
            cl = col.lower()
            if 'date' in cl:
                date_val = str(row[col]).strip() if pd.notna(row[col]) else ''
            elif 'salary' in cl or 'income' in cl or 'credit' in cl:
                try:
                    salary = float(row[col]) if pd.notna(row[col]) else 0
                except (ValueError, TypeError):
                    salary = 0
            elif 'expense' in cl or 'spend' in cl or 'debit' in cl or 'name' in cl or 'category' in cl:
                expense_name = str(row[col]).strip() if pd.notna(row[col]) else ''
            elif 'amount' in cl or 'value' in cl or 'money' in cl:
                try:
                    amount = float(row[col]) if pd.notna(row[col]) else 0
                except (ValueError, TypeError):
                    amount = 0
            elif 'note' in cl or 'remark' in cl or 'description' in cl:
                note = str(row[col]).strip() if pd.notna(row[col]) else ''

        if not date_val:
            for col in df.columns:
                if pd.notna(row[col]):
                    try:
                        dt = pd.to_datetime(row[col])
                        if pd.notna(dt):
                            date_val = dt.strftime('%Y-%m-%d')
                            break
                    except Exception:
                        val = str(row[col]).strip()
                        if '-' in val or '/' in val:
                            date_val = val
                            break

        parsed_date = None
        if date_val:
            clean = date_val.split(' ')[0].strip()
            for fmt in ['%Y-%m-%d', '%d-%m-%Y', '%d/%m/%Y', '%m/%d/%Y']:
                try:
                    parsed_date = datetime.strptime(clean, fmt)
                    break
                except Exception:
                    continue

            if not parsed_date:
                try:
                    dt = pd.to_datetime(clean)
                    if pd.notna(dt):
                        parsed_date = dt.to_pydatetime()
                except Exception:
                    pass

        month_name = ''
        year = 0
        date_str = date_val

        if parsed_date:
            try:
                month_name = parsed_date.strftime('%B')
                year = parsed_date.year
                date_str = parsed_date.strftime('%Y-%m-%d')
            except Exception:
                pass

        if salary > 0 and not expense_name:
            records.append({
                'date': date_str,
                'type': 'income',
                'category': 'Salary',
                'amount': salary,
                'note': note or 'Salary Credit',
                'month': month_name,
                'year': year,
            })

        if expense_name and amount > 0:
            category = detect_category(expense_name)
            records.append({
                'date': date_str,
                'type': 'expense',
                'category': category,
                'description': expense_name,
                'amount': amount,
                'note': note,
                'month': month_name,
                'year': year,
            })

    return records


def detect_category(name):
    lower = name.lower()
    if 'credit card' in lower or 'card bill' in lower:
        return 'Credit Card'
    if 'wifi' in lower or 'broadband' in lower or 'fiber' in lower:
        return 'Wifi'
    if 'recharge' in lower or 'mobile' in lower:
        return 'Mobile Recharge'
    if 'electricity' in lower or 'power' in lower or 'light' in lower:
        return 'Electricity'
    if 'rent' in lower:
        return 'Rent'
    if 'emi' in lower or 'loan' in lower:
        return 'EMI'
    if 'petrol' in lower or 'diesel' in lower or 'fuel' in lower:
        return 'Fuel'
    if any(w in lower for w in ['movie', 'netflix', 'hotstar', 'spotify', 'entertainment', 'prime']):
        return 'Entertainment'
    if any(w in lower for w in ['grocer', 'zomato', 'swiggy', 'food', 'lunch', 'dinner', 'tea', 'snack']):
        return 'Food'
    if any(w in lower for w in ['amazon', 'flipkart', 'myntra', 'shopping', 'purchase']):
        return 'Shopping'
    if any(w in lower for w in ['uber', 'auto', 'metro', 'travel', 'train', 'flight']):
        return 'Travel'
    if any(w in lower for w in ['doctor', 'medicine', 'hospital', 'medical', 'pharmacy']):
        return 'Medical'
    if any(w in lower for w in ['sip', 'mutual', 'stock', 'invest']):
        return 'Investment'
    return 'Other'
