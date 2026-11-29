# sutt-fotmob

My submission for the SUTT App Dev recruitment task. I'm building a football app
inspired by FotMob using React Native and Expo, with data from football-data.org.

I went with the first option (FotMob + the storefront warm-up) since I haven't done
app development before.

## Running it

npm install
npx expo start

Then scan the QR code with Expo Go or press w to open it in the browser.

## What's done so far

- Set up the Expo project and got it running on my phone and in the browser
- Made a small practice screen with a goal counter and reset button to understand
  useState and buttons
- Made my first reusable component, TeamRow (src/components/TeamRow.tsx), and
  used it a few times on the home screen

## Next

- Storefront warm-up (login with Firebase, fetching products, FlashList)
- Matches screen with yesterday/today/tomorrow
- Match, team and league screens
- Login and protected routes

## AI usage

I used Claude to help me get started. Mostly for setting things up and fixing errors
I didn't understand (npm breaking because of the & in my Windows username, and the
Expo tunnel not working on campus wifi), and for explaining concepts like components,
props, state and styling. I wrote and tested the code myself and went through what
each line does.
