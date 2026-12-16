using UnrealBuildTool;

public class EnemyRadarAuthoring : ModuleRules
{
    public EnemyRadarAuthoring(ReadOnlyTargetRules target) : base(target)
    {
        PrivateDependencyModuleNames.AddRange(new string[]
        {
            "Core", "CoreUObject", "Engine", "UnrealEd", "BlueprintGraph", "AssetRegistry", "UMG", "UMGEditor", "Slate", "SlateCore", "SlateNullRenderer"
        });
    }
}


