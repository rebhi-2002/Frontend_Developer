# -------------------
# -- Concatenatoin --
# -------------------

msg = "I Love"
lang = "Python"
# print(msg + lang)  # I LovePython
# print(msg + " " + lang)  # I Love Python
# print(msg + lang) وبطبع عادي " Python"  او هين قبل "I Love " او اذا بديش احط " " في الطباعة بعمل مسافة بعد

# ---------------------------------------------------------

full = msg + " " + lang
# print(full)  # I Love Python

# ---------------------------------------------------------

a = "First \
Second \
Third"

b = "A \
B \
C"

# print(a+b)  # First Second ThirdA B C
# print(a + " " + b)  # First Second Third A B C
# print(a + "\n" + b)
# First Second Third
# A B C

# print(a"\n"b) # invalid
# print(a\nb) # invalid
# print("Hello\nWorld")  # valid

# ---------------------------------------------------------

# print("HelloWorld" + 1)  # TypeError: can only concatenate str (not "int") to str
# :من عندي
# print("HelloWorld" + " " + "1") # بس هين الواحد ك نص يعتبر مش ك رقم يعني ما بنفع اعمل عليه عمليات حسابية
