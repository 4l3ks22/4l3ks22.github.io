---
title: Predicting marathon slowdowns
context: Master’s project with one partner, 2026
summary: A model that predicts a runner’s finish time from how the race has gone so far.
tech: Python, pandas, Keras, Gradio
order: 1
page: true
---

## The question

Many marathon runners slow down late in the race. We wanted to know how early you can see it coming, and whether the weather and the course make a difference.

## What we did

We cleaned 235,691 results from the Boston, New York and Hamburg marathons and joined them with weather and course elevation data. Then we trained and compared three types of neural network.

To test them fairly, we kept 12 race days completely out of the training. The models had to predict races they had never seen.

## What we found

From the halfway split, the model predicts the finish time with an average error of 6.8 minutes. Simply assuming the runner keeps an even pace gives an error of 13.9 minutes.

Weather and elevation added little. The runner’s own pacing already carries most of the information.

## Trying it out

We also built a web app where runners enter their split times and see a predicted finish.
