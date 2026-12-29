---
title: Neural network from scratch
context: Bachelor project with one partner, 2025
summary: A network that recognises handwritten digits, written in Java without a machine learning library.
tech: Java, JUnit
order: 3
code: https://github.com/4l3ks22/Bachelor-Neural-Networks
page: true
---

## The idea

Machine learning libraries hide most of the maths. We wrote every step ourselves instead: forward propagation, backpropagation and the training loop.

## How it works

Each image is 8 × 8 pixels, so the network has 64 inputs. They feed into one hidden layer, then into 10 outputs, one for each digit. The weights are updated after every image.

We trained it on 3,823 images and tested it on 1,797 others. Unit tests check the main calculations, including both propagation steps.

## Results

We compared six learning rates, using 15 hidden neurons and 1,000 training rounds:

| Learning rate | Test accuracy |
| --- | --- |
| 0.0001 | 95.10% |
| 0.001 | 95.44% |
| 0.01 | 95.94% |
| 0.02 | 96.38% |
| 0.05 | 96.05% |
| 0.1 | 96.55% |

Each row is a single run. The starting weights are random, so the results change slightly every time.
