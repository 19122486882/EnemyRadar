#pragma once

#include "Commandlets/Commandlet.h"
#include "EnemyRadarAuthoringCommandlet.generated.h"

UCLASS()
class UEnemyRadarAuthoringCommandlet : public UCommandlet
{
    GENERATED_BODY()

    virtual int32 Main(const FString& Params) override;
};
