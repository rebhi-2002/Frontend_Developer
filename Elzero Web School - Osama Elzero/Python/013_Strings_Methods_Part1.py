# ---------------------
# -- Strings Methods --
# ---------------------

# len(a): Return the number of items in a container.
a = "I Love Python"
b = "     I Love Python    "
print(len(a))  # 13
print(len(b))  # 22

# ---------------------------------------------------------------

# strip() rstrip() lstrip()
# rstrip(): بتشيل المسافات من على اليمين
# lstrip(): بتشيل المسافات من على الشمال
# strip(): بتشيل المسافات من على اليمين ومن على الشمال

a = "    I Love Python    "
print(a.strip())
print(a.rstrip())
print(a.lstrip())
print(len(a.lstrip()))

a = "####I Love Python####"
print(a.strip("#"))
print(a.rstrip("#"))
print(a.lstrip("#"))

a = "@#@#@#I Love Python@#@#@#"
print(a.strip("@#"))
print(a.rstrip("@#"))
print(a.lstrip("@#"))

# title()

b = "I Love 2d Graphics and 3g Technology and python"
print(b.title())  # I Love 2D Graphics And 3G Technology And Python
# اول حرف من كل كلمة هيكون كبير واول حرف من الحروف يلي بعد الارقام هيكون كبير

# capitalize()

b = "I Love 2d Graphics and 3g Technology and python"
print(b.capitalize())  # I love 2d graphics and 3g technology and python

# zfill(width) :Pad a numeric string with zeros on the left, to fill a field of the given width.

c, d, e, f = "1", "11", "111", "1111"

print(c)  # 1
print(d)  # 11
print(e)  # 111
print(f)  # 1111

print(c.zfill(4))  # 0001
print(d.zfill(4))  # 0011
print(e.zfill(4))  # 0111
print(f.zfill(4))  # 1111

# upper() :Return a copy of the string converted to uppercase.

g = "osama"
print(g.upper())  # OSAMA

# lower() :Return a copy of the string converted to lowercase.

h = "OSama"
print(h.lower())  # osama
