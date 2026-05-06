# ---------------------
# -- Strings Methods --
# ---------------------

# replace(Old Value, New Value, Count)

a = "Hello One Two Three One One"
print(a.replace("One", "1"))  # Hello 1 Two Three 1 1
print(a.replace("One", "1", 1))  # Hello 1 Two Three One One
print(a.replace("One", "1", 2))  # Hello 1 Two Three 1 One

# join(Iterable)

myList = ["Osama", "Mohamed", "ELsayed"]
print("-".join(myList))  # Osama-Mohamed-ELsayed
print(" ".join(myList))  # Osama Mohamed ELsayed
print(", ".join(myList))  # Osama, Mohamed, ELsayed
print(type(", ".join(myList)))  # <class 'str'>
