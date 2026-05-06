# -----------
# -- Tuple --
# -----------

# Tuple With One Element

#myTuple1 = ("Osama")
#myTuple2 = "Osama"
# print(myTuple1)  # Osama
# print(myTuple2)  # Osama
# print(type(myTuple1))  # <class 'str'>
# print(type(myTuple2))  # <class 'str'>

myTuple1 = ("Osama",)
myTuple2 = "Osama",

print(myTuple1)  # ('Osama',)
print(myTuple2)  # ('Osama',)

print(type(myTuple1))  # <class 'tuple'>
print(type(myTuple2))  # <class 'tuple'>
print(len(myTuple1))  # 1
print(len(myTuple2))  # 1

# Tuple Concatenation

a = (1, 2, 3, 4)
b = (5, 6)

c = a + b
d = a + ("A", "B", True) + b

print(c)  # (1, 2, 3, 4, 5, 6)
print(d)  # (1, 2, 3, 4, 'A', 'B', True, 5, 6)

# Tuple, List, String Repeat (*)

myString = "Osama"
myList = [1, 2]
myTuple = ("A", "B")

print(myString * 6)  # OsamaOsamaOsamaOsamaOsamaOsama
print(myList * 6)  # [1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2]
print(myTuple * 6)  # ('A', 'B', 'A', 'B', 'A', 'B', 'A', 'B', 'A', 'B', 'A', 'B')

# Methods => Count()

a = (1, 3, 7, 8, 2, 6, 5, 8)
print(a.count(8))  # 2

# Method => index()

b = (1, 3, 7, 8, 2, 6, 5)
print(b.index(7))  # 2
# print("The Position of Index Is:" + b.index(7))  # TypeError: can only concatenate str (not "int") to str
print("The Position of Index Is: {:d}".format(b.index(7)))
print(f"The Position of Index Is: {b.index(7)}")  # The Position of Index Is: 2

# Tuple Destruct

a = ("A", "B", "C")

x, y, z = "A", "B", "C"
x, y, z = a

print(x)  # A
print(y)  # B
print(z)  # C

a = ("A", "B", 4, "C")

# x, y, z = a  # ValueError: too many values to unpack (expected 3)
x, y, _, z = a

print(x)  # A
print(y)  # B
print(z)  # C
