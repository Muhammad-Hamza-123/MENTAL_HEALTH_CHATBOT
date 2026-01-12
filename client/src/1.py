from sklearn.naive_bayes import GaussianNB

# Simple features: height, weight, shoe size
X = [[180, 80, 44], [170, 70, 43], [160, 60, 38], [165, 65, 39]]
y = ['male', 'male', 'female', 'female']

model = GaussianNB()
model.fit(X, y)

print("Prediction for [175, 75, 42]:", model.predict([[175, 75, 42]]))
