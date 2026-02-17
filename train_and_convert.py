import tensorflow as tf
import numpy as np

# Training data for AND Gate
X = np.array([[0,0], [0,1], [1,0], [1,1]], dtype=np.float32)
y = np.array([[0], [0], [0], [1]], dtype=np.float32)

# Build a simple Perceptron
model = tf.keras.Sequential([
    tf.keras.layers.Dense(units=1, input_shape=[2], activation='sigmoid')
])

# Train the model
model.compile(optimizer='sgd', loss='binary_crossentropy')
model.fit(X, y, epochs=500, verbose=0)

# Convert to TFLite format
converter = tf.lite.TFLiteConverter.from_keras_model(model)
tflite_model = converter.convert()

# Save the model
with open('model.tflite', 'wb') as f:
    f.write(tflite_model)

print("model.tflite has been generated successfully!")