---
title: Movie database web app
context: Team of three, 2025
summary: A web app for searching movies, series and the people behind them, with accounts, ratings and bookmarks.
tech: C#, ASP.NET Core, Entity Framework Core, PostgreSQL, React
order: 2
code: https://github.com/4l3ks22/IT-Complex-Systems-Project
page: true
---

## What it does

Visitors can search for titles and people from one search bar and browse by genre. With an account, they can also rate titles and save bookmarks.

## How it’s built

The app has three parts. A PostgreSQL database holds the movie data, built from IMDb tables. An API in C# reads and writes that data. The React front end shows it, in light or dark mode.

## My part

I worked mainly on the data model, the API endpoints, token login and registration. I also set up the structure of the React app and built the ratings. My teammates worked on search, genres, bookmarks and password hashing, among other things.

## What I’d improve

The project has no automated tests, and a few API actions, such as changing bookmarks, don’t check the login token yet. Those are the first two things I would fix.
