# ---------------
# -- Variables --
# ---------------
# Source Code : Original Code You Write it in Computer
# Translation : Converting Source Code Into Machine Language
# Compilation : Translate Code Before Run Time
# Run Time : Period App Take To Executing Commands
# Interpreted : Code Translated On The Fly During Execution
# --------------------------------------------------------

# python => dynamically typic language

x = "10"
x = "Hello"

print(x)  # لو عملت هيك error هيصير في C ومش موجود في باقي لغات البرمجة مثلا زي لغة .string <= Hello وبعدين integer <= أول شي 10 run time في الميموري أثناء ال data type بتغير نوع ال

# --------------------------------------------------------

# توضيح للمتغيرات المحجوزة في البايثون #

# x100  # no problem لأنه مش محجوز
# if  # problem
# class  # problem
# classs  # no problem لأنه مش محجوز
# True  # problem
# iff  # no problem لأنه مش محجوز

# problem لاحظ تغير اللون عند وجود
# لونه أبيض variable ال

# --------------------------------------------------------

# Reserved Words
help("keywords")  # هيطلع الكلمات المحجوزة

# False               class               from                or
# None                continue            global              pass
# True                def                 if                  raise
# and                 del                 import              return
# as                  elif                in                  try
# assert              else                is                  while
# async               except              lambda              with
# await               finally             nonlocal            yield
# break               for                 not

# --------------------------------------------------------

# int a=1,b=2,c=3 ;
a, b, c = 1, 2, 3

print(a)
print(b)
print(c)

# --------------------------------------------------------

a, b, c = 1, 2

print(a)
print(b)
print(c)  # ValueError: not enough values to unpack (expected 3, got 2)
#  متوقع منك ثلاثة وإنت أعطيتني إثنين بس unpack يلي انت حاططها مش كفاية على شان ينعملها value ال

# --------------------------------------------------------

a, b, c = 1, 2, 3, 4

print(a)
print(b)
print(c)  # ValueError: too many values to unpack (expected 3) | كثير وانا متوقع منك بس ثلاثة value في
