# ------------------------
# -- Strings Formatting --
# ------------------------

name = "Osama"
age = 36
rank = 10

print("My Name is: " + name)  # My Name is: Osama
# print("My Name is: " + name + " And My Agd is: " + age)  # Type Error

print("My Name is: %s" % "Osama")  # My Name is: Osama
print("My Name is: %s" % name)  # My Name is: Osama
print("My Name is: %s and My Age is: %d" % (name, age))
print("My Name is: %s and My Age is: %d and My Rank is: %f" % (name, age, rank))

# %s => String
# %d => Number
# %f => Float

n = "Osama"
l = "Python"
y = 10

print("My Name is %s Iam %s Developer With %d Years Exp" % (n, l, y))

# Control Floating Point Number

myNumber = 10
print("My Number is: %d" % myNumber)  # My Number is: 10
print("My Number is: %f" % myNumber)  # My Number is: 10.000000
print("My Number is: %.2f" % myNumber)  # My Number is: 10.00
print("My Number is: %.1f" % myNumber)  # My Number is: 10.0


# Truncate String

myLongString = "Hello Peoples of Elzero Web School I Love You All"
print("Message is %s" % myLongString)
print("Message is %.5s" % myLongString)  # Hello
