# -----------------------------
# -- Lists --
# -----------
# [1] List Items Are Enclosed in Square Brackets
# [2] List Are Ordered, To Use Index To Access Item
# [3] List Are Mutable => Add, Delete, Edit
# [4] Lists Item Is Not Unique
# [5] List Can Have Different Data Types
# -----------------------------

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]

print(myAwesomeList)  # Whole List
print(myAwesomeList[1])  # Two
print(type(myAwesomeList[1]))  # <class 'str'>
print(myAwesomeList[-1])  # True
print(myAwesomeList[-3])  # 1

print(myAwesomeList[1:4])  # ['Two', 'One', 1]
print(myAwesomeList[:4])  # ['One', 'Two', 'One', 1]
print(myAwesomeList[1:])  # ['Two', 'One', 1, 100.5, True]

print(myAwesomeList[::1])  # ['One', 'Two', 'One', 1, 100.5, True]
print(myAwesomeList[::2])  # ['One', 'One', 100.5]

# print(myAwesomeList[150])  # IndexError: list index out of range

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
print(myAwesomeList)  # ['One', 'Two', 'One', 1, 100.5, True]

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
myAwesomeList[1] = 2
print(myAwesomeList)  # ['One', 2, 'One', 1, 100.5, True]

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
myAwesomeList[-1] = False
print(myAwesomeList)  # ['One', 'Two', 'One', 1, 100.5, False]

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
myAwesomeList[1] = 2
myAwesomeList[-1] = False
print(myAwesomeList)  # ['One', 2, 'One', 1, 100.5, False]

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
myAwesomeList[0:2] = []
print(myAwesomeList)  # ['One', 1, 100.5, True]

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
myAwesomeList[0:3] = []
print(myAwesomeList)  # [1, 100.5, True]

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
myAwesomeList[0:3] = ["A", "B", "C"]
print(myAwesomeList)  # ['A', 'B', 'C', 1, 100.5, True]

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
myAwesomeList[0:3] = ["A", "B"]
print(myAwesomeList)  # ['A', 'B', 1, 100.5, True]

myAwesomeList = ["One", "Two", "One", 1, 100.5, True]
myAwesomeList[0:3] = ["A"]
print(myAwesomeList)  # ['A', 1, 100.5, True]
