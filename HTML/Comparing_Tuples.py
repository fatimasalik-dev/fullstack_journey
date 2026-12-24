txt = 'today is 6th february, I registered to my courses'
words = txt.split()
t = list()
for word in words:
    t.append((len(word), word))

t.sort(reverse = True)
res = list()
for length,word in t:
    res.append(word)
print(res)
