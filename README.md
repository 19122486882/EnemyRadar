# Enemy Radar source (0.1.34)

Enemy Radar is a Deep Rock Galactic mod with a circular 10-metre horizontal radar. Mod Hub exposes positioning, refresh rate, radar and marker size and opacity, friendly marks, and the border. Preferences persist in the EnemyRadarPreferences save slot.

This snapshot matches the asset inventory of the standard Enemy Radar 0.1.34 local build (not Enemy Radar Extended). It includes the Ctrl outline material and parameters, and the settings lifecycle changes for Mod Hub and Unified UI (UUI).

This tree contains the editable Unreal Blueprint assets, the C++ editor commandlet that authored and modified their graphs, and a small JavaScript reference model for contact projection. The shipped game runs the cooked Blueprints. The C++ commandlet is an editor tool, and the JavaScript file is a reference model.

## Build inputs

Install Unreal Engine 4.27.2, the Windows C++ build tools, and obtain DRG-Modding/FSD-Template at commit 15fef14b2c20ce25d11b60346f0b7f8db500d7e3. Supply the compatible Mod Hub editor interface assets in Content/_ModHub in that project. Enemy Radar references IHubMod and IHubPageWidget by their existing asset paths. Install Mod Hub separately in the game.

Copy the included Content/EnemyRadar and Plugins/EnemyRadarAuthoring directories into that template. Work from the supplied editable assets. The commandlet also contains historical graph-editing steps for earlier revisions, so do not rerun them in sequence on these already-authored assets.

## Build and package on Windows

Set $ue to the UE 4.27 Engine directory and $project to the full path of FSD.uproject. Run from the FSD project directory.

```powershell
& "$ue/Build/BatchFiles/Build.bat" FSDEditor Win64 Development "-Project=$project" -WaitMutex
& "$ue/Binaries/Win64/UE4Editor-Cmd.exe" $project -run=EnemyRadarAuthoring -ValidateRadarDots -unattended -nullrhi -nosound

$cook = Join-Path (Get-Location) 'Saved/EnemyRadarCook'
& "$ue/Binaries/Win64/UE4Editor-Cmd.exe" $project -run=Cook -TargetPlatform=WindowsNoEditor "-CookDir=$PWD/Content/EnemyRadar" "-OutputDir=$cook" -CookNoMaps -NoDefaultMaps -SkipCookingEditorContent -unattended -nullrhi -nosound
```

Create an UnrealPak response file mapping the cooked FSD/AssetRegistry.bin to ../../../FSD/AssetRegistry.bin and the cooked FSD/Content/EnemyRadar files to ../../../FSD/Content/EnemyRadar/. Include files that correspond to the assets in this tree, including their cooked companion files. Run UnrealPak with -Create pointing to the response file and name the output EnemyRadar_P.pak. Put the PAK in a ZIP for distribution.

## Where to start

- InitCave creates the radar HUD, scans and classifies targets, and applies the horizontal distance limit.
- WBP_EnemyRadar draws player-relative dots. BP_RadarScanner obtains candidates and BP_RadarTargetState reads their state.
- WBP_RadarSettings applies live settings. BP_RadarPreferences stores them. InitSpacerig registers the settings page in the lobby.
- EnemyRadarAuthoringCommandlet.cpp documents the authored Blueprint connections as executable editor code. Search for CollectContacts, UseHorizontalRadarRange, ExtendRadarSettings, and PersistRadarSettings.
- radar.mjs is useful for checking the range cutoff and the yaw-relative projection without launching Unreal.

Enemy Radar was inspired by the earlier EnemyRadar mod and developed with AI assistance. Obtain the template, Unreal Engine, game, and Mod Hub from their respective projects.

Directional warnings follow nearby enemies around the crosshair. In Mod Hub, adjust intensity, maximum arc count, and arc style. The radar excludes Cave Leeches.
