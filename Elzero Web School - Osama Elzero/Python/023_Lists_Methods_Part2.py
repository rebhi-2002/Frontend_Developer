# -------------------
# -- Lists Methods --
# -------------------

# clear() | Remove all items from list.

a = [1, 2, 3, 4]
a.clear()
print(a)  # []

# copy() | Return a shallow copy of the list.

b = [1, 2, 3, 4]
c = b.copy()

print(b)  # Main List
print(c)  # Copied List

b.append(5)

print(b)  # Main List
print(c)  # Copied List

# count() | Return number of occurrences of value.

d = [1, 2, 3, 4, 3, 9, 10, 1, 2, 1]
print(d.count(1))  # 3

# index() | Return first index of value.

e = ["Osama", "Ahmed", "Sayed", "Ramy", "Ahmed", "Ramy"]
print(e.index("Ramy"))  # 3
# print(e.index("Ram"))  # ValueError: 'Ram' is not in list

# insert() | Insert object before index.

f = [1, 2, 3, 4, 5, "A", "B"]
f.insert(0, "Test")  # ['Test', 1, 2, 3, 4, 5, 'A', 'B']
f.insert(-1, "Test")  # [1, 2, 3, 4, 5, 'A', 'Test', 'B']

print(f)

# pop() | Remove and return item at index (default last).

g = [1, 2, 3, 4, 5, "A", "B"]
print(g.pop(2))  # 3
print(g.pop(-1))  # B
print(g.pop(-3))  # 5
