# ---------------------
# -- Strings Methods --
# ---------------------

# split() rsplit() :Return a list of the words in the string, using sep as the delimiter string.

a = "I Love Python and PHP and MySQL"
print(a.split())  # ['I', 'Love', 'Python', 'and', 'PHP', 'and', 'MySQL']
print(type(a.split()))  # <class 'list'>

a1 = "ILovePythonandPHPandMySQL"
print(a1.split())  # ['ILovePythonandPHPandMySQL']

b = "I-Love-Python-and-PHP-and-MySQL"
print(b.split())  # ['I-Love-Python-and-PHP-and-MySQL']
print(b.split("-"))  # ['I', 'Love', 'Python', 'and', 'PHP', 'and', 'MySQL']

c = "I-Love-Python-and-PHP-and-MySQL"
print(c.split(sep="-", maxsplit=2))
# ['I', 'Love', 'Python-and-PHP-and-MySQL']
print(c.split("-", 2))  # ['I', 'Love', 'Python-and-PHP-and-MySQL']
print(c.split("-", 3))  # ['I', 'Love', 'Python', 'and-PHP-and-MySQL']

d = "I-Love-Python-and-PHP-and-MySQL"
print(d.rsplit("-", 2))  # ['I-Love-Python-and-PHP', 'and', 'MySQL']
print(d.rsplit("-", 3))  # ['I-Love-Python-and', 'PHP', 'and', 'MySQL']

# center() :center expected at least 1 argument, got 0

e = "Osama"
print(e.center(9))  # Spaces
print(e.center(9, "#"))  # Hashes
print(e.center(15, "@"))  # @

# count() :count(x: str, start: Optional[int]=..., end: Optional[int]=..., /) -> int

f = "I Love Python and PHP Because PHP is Easy"
print(f.count("PHP"))  # 2 PHP Words
print(f.count("Php"))  # 0 | the character case sensitive
print(f.count("PHP", 0, -1))  # 2 | default
print(f.count("PHP", 0, 25))  # Only One PHP Words
print(f.count("PHP", 0, 35))  # 2

# swapcase() :Convert uppercase characters to lowercase and lowercase characters to uppercase.

g = "I Love Python"
h = "i lOVE pYTHON"
print(g.swapcase())
print(h.swapcase())

# startswith()

i = "I Love Python"
print(i.startswith("I"))  # True
print(i.startswith("S"))  # False
print(i.startswith("P", 7, 12))  # True | Pytho | print(i[7:12])


# endswith()

j = "I Love Python"
print(j.endswith("n"))  # True
print(j.endswith("N"))  # False
print(j.endswith("S"))  # False
print(j.endswith("e", 2, 6))  # True | Lov{e} | print(j[2:6])
