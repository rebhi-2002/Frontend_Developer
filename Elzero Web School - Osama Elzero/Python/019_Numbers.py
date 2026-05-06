# -------------
# -- Numbers --
# -------------

# Integer

print(type(1))
print(type(100))
print(type(10))
print(type(-10))
print(type(-110))

# Float

print(type(1.500))
print(type(100.99))
print(type(-10.99))
print(type(0.99))
print(type(-0.99))

# Complex

myComplexNumber = 5+6j

print(type(myComplexNumber))

print("Real Part Is: {}".format(myComplexNumber))  # (5+6j)
print("Real Part Is: {}".format(myComplexNumber.real))  # 5.0
print("Imaginary Part Is: {}".format(myComplexNumber.imag))  # 6.0

# [1] You Can Convert From Int To Float or Complex
# [2] You Can Convert From Float To Int or Complex
# [3] You Cannot Convert Complex To Any Type

print(100)  # 100
print(float(100))  # 100.0
print(complex(100))  # (100+0j)

print(10.50)  # 10.50
print(int(10.50))  # 10
print(complex(10.50))  # (10.5+0j)

print(10+9j)
print(int(10+9j))  # TypeError: cannot convert complex to int
