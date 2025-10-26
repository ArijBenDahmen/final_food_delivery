Flutter project helper notes
=============================

Problem you saw
----------------
You ran `flutter clean` from:

  C:\ProjectFinal\food_delivery_meal-main

and saw:

  Error: No pubspec.yaml file found.

That's because the actual Flutter project's `pubspec.yaml` is inside the nested folder:

  C:\ProjectFinal\food_delivery_meal-main\food_delivery_meal-main\pubspec.yaml

Quick fixes
-----------
1) Run commands from the Flutter project root (the nested folder):

```powershell
cd 'C:\ProjectFinal\food_delivery_meal-main\food_delivery_meal-main'
flutter clean
flutter pub get
flutter run
```

2) Shortcut: from the parent folder we've added a small helper script `flutter_cmds.ps1` that will cd into the correct folder and run the command for you. Example:

```powershell
cd 'C:\ProjectFinal\food_delivery_meal-main'
.\flutter_cmds.ps1 clean
.\flutter_cmds.ps1 get
.\flutter_cmds.ps1 run
```

Notes about backend connectivity (important when testing the app)
----------------------------------------------------------------
- The Flutter project uses `lib/common/globs.dart` and `SVKey.mainUrl`.
- Default in the project: `http://192.168.1.2:3001` (the Flutter code expects the backend on that host/port).
- If you run the app in an Android emulator, use `10.0.2.2:3001` (Android emulator shortcut) OR update `SVKey.mainUrl` to the reachable address.
- If you use a physical device, ensure the device and the backend machine are on the same LAN and the backend firewall allows incoming connections to port 3001.

If you want, I can:
- Update `lib/common/globs.dart` to use 10.0.2.2 by default for emulator testing.
- Run through your smoke tests (signup/login/forgot) and help interpret responses.
