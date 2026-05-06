# ----------------------------
# type() =>  بتظهرلك نوع البيانات يلي إنت بتتعامل معاها
# All Data in Python is Object => جميع البيانات في لغة بايثون عبارة عن كائن
# ----------------------------

print(10)
print(type(10))  # int => Integer
print(type(100))  # int => Integer
print(type(-50))  # int => Integer

print(type(100.9))  # float => Floating Point Number
print(type(1.950950))  # float => Floating Point Number
print(type(-100.9595))  # float => Floating Point Number

print(type("Hello Python"))  # str => string

print(type([1, 2, 3, 4, 5]))  # list => List

print(type((1, 2, 3, 4, 5)))  # tuple => Tuple

print(type({"One": 1, "Two": 2, "Three": 3}))  # dict => Dictionary

print(2 == 2)  # True
print(2 == 4)  # False
print(type(2 == 2))  # bool => Boolean
