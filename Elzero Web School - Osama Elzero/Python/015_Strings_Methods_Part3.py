# ---------------------
# -- Strings Methods --
# ---------------------

# index(SubString, Start, End)

a = "I Love Python"
# print(a.index("P"))  # Index Number 7
# print(a.index("P", 0, 10))  # Index Number 7
# print(a.index("P", 0, 5))  # Through Error

# find(SubString, Start, End)

b = "I Love Python"
print(b.find("P"))  # Index Number 7
print(b.find("P", 0, 10))  # Index Number 7
print(b.find("P", 0, 5))  # -1

# rjust(Width, Fill Char) ljust(Width, Fill Char) | like center()

c = "Osama"
print(c.rjust(10))  # [     Osama]
print(c.rjust(10, "#"))  # [#####Osama]

d = "Osama"
print(d.ljust(10))  # [Osama]
print(d.ljust(10, "#"))  # [Osama#####]

# splitlines()

e = """First Line
Second Line
Third Line"""
print(e)
print(e.splitlines())  # ['First Line', 'Second Line', 'Third Line']
print(type(e.splitlines()))  # <class 'list'>

f = "First Line\nSecond Line\nThird Line"
print(f.splitlines())  # ['First Line', 'Second Line', 'Third Line']

# expandtabs()

g = "Hello\tWorld\tI\tLove\tPython"
print(g)  # Hello   World   I       Love    Python
print(g.expandtabs(2))  # Hello World I Love  Python
print(g.expandtabs(20))

one = "I Love Python And 3G"
two = "I Love Python And 3g"
print(one.istitle())  # True
print(two.istitle())  # False

three = " "
four = ""
print(three.isspace())  # True
print(four.isspace())  # False

five = 'i love python'
six = 'I Love Python'
print(five.islower())  # True
print(six.isupper())  # False

seven = "osama_elzero"
eight = "OsamaElzero100"
nine = "Osama--Elzero100"

print(seven.isidentifier())  # True | Variable
print(eight.isidentifier())  # True
print(nine.isidentifier())  # Fales

x = "AaaaaBbbbbb"
y = "AaaaaBbbbbb111"
print(x.isalpha())  # True | alphabetic character A-Z
print(y.isalpha())  # False

u = "AaaaaBbbbbb"
z = "AaaaaBbbbbb111"
print(u.isalnum())  # True | alpha-numeric include character A-Z & number 0-9
print(z.isalnum())  # True
