# Part B - Where Should the Cafe Keep Its Data?

CSI-513 Mobile Application Development - Assignment 1.
Answers are based on the official documentation of each database.
No database is built into the app; the menu data lives in the code.

## Q4 - Know Your Databases

|  | AsyncStorage | SQLite | Supabase | Firebase Firestore |
| --- | --- | --- | --- | --- |
| Documentation link | https://react-native-async-storage.github.io/async-storage/ | https://docs.expo.dev/versions/latest/sdk/sqlite/ | https://supabase.com/docs | https://firebase.google.com/docs/firestore |
| Storage structure | Key-value string pairs | Tabular SQL tables | Tabular SQL Postgres tables | Object-based NoSQL documents |
| Type of data handled best | Small simple data | Structured relational data | Structured relational data | Flexible document data |
| Offline support | Works fully offline | Works fully offline | Needs internet connection | Offline cache, syncs later |
| Ideal use case | Settings, tokens, small flags | Structured data on phone | Shared backend with login | Real-time synced app data |
| Scalability | One device only | Large data, one device | Scales with hosted Postgres | Scales automatically, worldwide |

> If the AsyncStorage docs site is not loading, use the official repository:
> https://github.com/react-native-async-storage/async-storage

## Q5 - Decide for the Cafe

**a) Menu and prices - Supabase.** The owner changes the menu every day and
every student must see the same prices. Supabase's ideal use is a shared
backend, so one update reaches all phones.

**b) Favourite items - AsyncStorage.** Favourites are small personal data that
stay on the phone. AsyncStorage handles small simple data and works fully
offline.

**c) Cart before the order - SQLite.** A cart is structured data (item,
quantity, price) that stays on the phone until checkout. SQLite handles
structured data on one device and works fully offline.

**d) Confirmed orders - Firebase Firestore.** Cafe staff must see an order as
soon as it is placed. Firestore's ideal use is real-time synced app data.

**e) Login session - AsyncStorage.** A session is a small token kept on the
phone. AsyncStorage's ideal use is settings and tokens, and it works fully
offline.

### Internet down for an hour - what still works?

- **Still work:** favourites (AsyncStorage), cart (SQLite) and login session
  (AsyncStorage). All three are stored on the phone.
- **Stop:** the menu (Supabase needs internet, so new prices cannot be loaded)
  and confirmed orders (staff cannot see them until the connection returns).

### One change so fewer things stop

Change **(a) the menu from Supabase to SQLite**. Keep a copy of the menu in
SQLite on the phone and refresh it from Supabase whenever the phone is online.
During an outage the student still sees the last saved menu and can build a
cart. The owner still edits prices in Supabase; phones pick them up next time
they are online. After this change only confirmed orders stop.
