# ----------------------------
# Escape Sequences Characters
# \b => Back Space
# \newline => Escape New Line + \
# \\ => Escape Back Slash
# \' => Escape Single Quotes
# \" => Escape Double Quotes
# \n => Line Feed
# \r => Carriage Return
# \t => Horizontal Tab
# \xhh => Character Hex Value
# ----------------------------

# Back Space
# print("Hello\bWorld")  # Will Remove o

# Escape New Line + Back Slash
# print("Hello \
# I Love \
# Python")
# print("Hello\nWorld")

# Escape Back Slash
# print("I Love Back Slash \") # error because \ is special Character
# print("I Love Back Slash \"")  # no error => [\"] one character بعتبرهم
# print("I Love Back Slash) # error => " لازم يتقفل بعلامة التنصيص string ال
# print("I Love Back Slash \\")
# Escape على شان تعمل Back Slash بحط بعدها Back Slash[\]إذا بدي أطبع ال

# Escape Single Quote
# print('I Love Single Quote')
# print('I Love Single Quote \'Test\' ')

# Escape Double Quotes
# print("I Love Double Quotes")
# print("I Love Double Quotes \"Test\" ")
# print("I Love Single Quote 'Test' ")  # => I Love Single Quote 'Test'
# print('I Love Double Quotes "Test" ')  # => I Love Double Quotes "Test"

# Line Feed
# print("Hellow World\nSecond Line")

# Carriage Return
# print("123456\rAbcd")
# \r بعدد الحروف يلي بعد ال \r وتحطه بالأول وبعدين هتحذف يلي قبل ال \r أول شي هتوخذ يلي بعد ال
# print("123456\rAbcde")  # Abcde6
# print("1234\r56")  # 5634
# print("123\r456")  # 456
# print("123456\r")  # 123456
# print("\r123456")  # 123456

# Horizontal Tab
# print("Hello\tPython")  # Hello   Python

# Character Hex Value
# print("\x4F")  # xhh => x4F => 4F = O => هيطبع أول حرف من اسمي
# print("\x4F\x73") # Os
# letter hex value او اكتب بجوجل IBM Knowledge Center[www.ibm.com] من النت شوف موقع Hex Value بتقدر تعرف قيم ال
