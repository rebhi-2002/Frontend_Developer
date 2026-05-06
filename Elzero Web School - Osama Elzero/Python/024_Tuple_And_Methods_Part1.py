# -----------------------------
# -- Tuple --
# -----------
# [1] Tuple Items Are Enclosed in Parentheses
# [2] You Can Remove The Parentheses If You Want
# [3] Tuple Are Ordered, To Use Index To Access Item
# [4] Tuple Are Immutable => You Cant Add Or Delete
# [5] Tuple Items IS Not Unique
# [6] Tuple Can Have Different Data Types
# [7] Operators Used in Strings and Lists Available In Tuples
# -----------------------------

# Tuple Syntax & Type Test

myAwesomeTupleOne = ("Osama", "Ahmed")
myAwesomeTupleTwo = "Osama", "Ahmed"

print(myAwesomeTupleOne)  # ('Osama', 'Ahmed')
print(myAwesomeTupleTwo)  # ('Osama', 'Ahmed')

print(type(myAwesomeTupleOne))  # <class 'tuple'>
print(type(myAwesomeTupleTwo))  # <class 'tuple'>

# Tuple Indexing

myAwesomeTupleThree = (1, 2, 3, 4, 5)
print(myAwesomeTupleThree[0])  # 1
print(myAwesomeTupleThree[-1])  # 5
print(myAwesomeTupleThree[-3])  # 3

# Tuple Assign Values

myAwesomeTupleFour = (1, 2, 3, 4, 5)
#myAwesomeTupleFour[2] = "Three"
#myAwesomeTupleFour[2] = []
# print(myAwesomeTupleFour) # 'tuple' object does not support item assignment

# Tuple Items

myAwesomeTupleFive = ("Osama", "Osama", 1, 2, 3, 100.5, True)
print(myAwesomeTupleFive[1])  # Osama
print(myAwesomeTupleFive[-1])  # True
