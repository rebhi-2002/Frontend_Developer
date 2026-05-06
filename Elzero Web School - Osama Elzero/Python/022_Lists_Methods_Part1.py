# -------------------
# -- Lists Methods --
# -------------------

# append()

myFriends = ["Osama", "Ahmad", "Sayed"]
myOldFriends = ["Haytham", "Samah", "Ali"]

myFriends.append("Alaa")
myFriends.append(100)
myFriends.append(100.200)
myFriends.append(True)
myFriends.append(myOldFriends)

print(myFriends)
# ['Osama', 'Ahmad', 'Sayed', 'Alaa', 100, 100.2, True, ['Haytham', 'Samah', 'Ali']]
print(myFriends[2])  # Sayed
print(myFriends[6])  # True
print(myFriends[7])  # ['Haytham', 'Samah', 'Ali']
print(myFriends[7][2])  # Ali

# extend()

a = [1, 2, 3, 4]
b = ["A", "B", "C"]
c = ["One", "Two"]

a.extend(b)
a.extend(c)
print(a)  # [1, 2, 3, 4, 'A', 'B', 'C', 'One', 'Two']

# remove()

x = [1, 2, 3, 4, 5, "Osama", True, "Osama", "Osama"]
x.remove("Osama")
print(x)  # [1, 2, 3, 4, 5, True, 'Osama', 'Osama']

# sort()

y = [1, 2, 100, 120, -10, 17, 29]

y.sort()  # y.sort(reverse=False) # default
print(y)  # [-10, 1, 2, 17, 29, 100, 120]
y.sort(reverse=True)
print(y)  # [120, 100, 29, 17, 2, 1, -10]

# y = [1, 2, 100, 120, -10, 17, 29, "Osama"]
# y.sort() # TypeError: '<' not supported between instances of 'str' and 'int'
# print(y)

# y = ["A", "Z", "C"]
# y.sort(reverse=True)
# print(y) # ['Z', 'C', 'A']

# reverse()

z = [10, 1, 9, 80, 100, "Osama", 100]
z.reverse()
print(z)  # [100, 'Osama', 100, 80, 9, 1, 10]
