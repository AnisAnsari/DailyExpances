import pandas as pd
data = {
    'Date': ['29-12-2024', '01-01-2025', '02-01-2025', '03-01-2025', '05-01-2025', '10-01-2025', '15-01-2025', '20-01-2025'],
    'Salary': [74562, '', '', '', '', 74562, '', ''],
    'Expense': ['', 'HDFC Credit Card', 'Wifi Recharge', 'Electricity Bill', 'Zomato Order', '', 'Netflix Subscription', 'Groceries'],
    'Amount': ['', 2447, 999, 1800, 450, '', 649, 1200],
    'Note': ['', 'Bill Payment', 'Monthly Recharge', 'Monthly Bill', 'Dinner', 'Salary Credit', 'Entertainment', 'BigBasket']
}
df = pd.DataFrame(data)
df.to_excel('D:\\practice\\DailyExpances\\backend\\uploads\\test.xlsx', index=False)
print('Test file created')
