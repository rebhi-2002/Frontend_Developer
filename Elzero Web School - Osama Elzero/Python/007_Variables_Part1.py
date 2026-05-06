# --------------------------------------
# -- Variables --
# ---------------
# Syntax => [Variables Name] [Assignment Operator] [Value]
#
# Name Convention and Rules
# [1] Can Start With (a-z A-Z) Or Underscore
# [2] You Cannot With Num Or Special Characters
# [3] Include (0-9) Or Underscore
# [4] Cannot Include Special Characters
# [5] Name is Not Like name [ Case Sensitive]
# --------------------------------------

# [1]
# myVariable = "My Value"
# print(myVariable)
# _myVariable = "My Value"
# print(_myVariable)

# [2]
# 100myVariable = "My Value"  # SyntaxError: invalid syntax \ unexpected token 'myVariable'
# print(100myVariable)
# @myVariable = "My Value"
# print(@myVariable)
# -myVariable = "My Value"  # SyntaxError: cannot assign to unary operator
# print(-myVariable)

# [3]
# my100Variable = "My Value"
# print(my100Variable)
# my100__Variable = "My Value"
# print(my100__Variable)

# [4]
# my-Variable = "My Value"
# print(my-Variable)
# my@Variable = "My Value"
# print(my@Variable)

# [5]
# name = "My Value"
# print(Name)  # NameError: name 'Name' is not defined. Did you mean: 'name'?
# Name = "My Value"
# print(Name)

# [6]
# print(Name)  # NameError: name 'Name' is not defined
# Name = "My Value"

# [variable الطرق يلي بتقدر تسمي فيها ال]
name = "Osama Elzero"  # Single Word => Normal
myName = "Osama Elzero"  # Two Worsd => camelCase
my_name = "Osama Elzero"  # Two Words => snake-case

print(name)
print(myName)
print(my_name)
