/////////////////////////////////////////////////////////////////////////////
//
// Version: 2.1.3.0
//
/////////////////////////////////////////////////////////////////////////////

/* eslint-disable @typescript-eslint/triple-slash-reference */
/// <reference path="./runtime-spawn-enums/atoll.d.ts" />
/// <reference path="./runtime-spawn-enums/abbasid.d.ts" />
/// <reference path="./runtime-spawn-enums/aftermath.d.ts" />
/// <reference path="./runtime-spawn-enums/badlands.d.ts" />
/// <reference path="./runtime-spawn-enums/battery.d.ts" />
/// <reference path="./runtime-spawn-enums/capstone.d.ts" />
/// <reference path="./runtime-spawn-enums/common.d.ts" />
/// <reference path="./runtime-spawn-enums/contaminated.d.ts" />
/// <reference path="./runtime-spawn-enums/dough.d.ts" />
/// <reference path="./runtime-spawn-enums/dry-lake.d.ts" />
/// <reference path="./runtime-spawn-enums/dumbo.d.ts" />
/// <reference path="./runtime-spawn-enums/eastwood.d.ts" />
/// <reference path="./runtime-spawn-enums/fire-storm.d.ts" />
/// <reference path="./runtime-spawn-enums/golmud-railway.d.ts" />
/// <reference path="./runtime-spawn-enums/granite-carrier.d.ts" />
/// <reference path="./runtime-spawn-enums/granite-downtown.d.ts" />
/// <reference path="./runtime-spawn-enums/granite-marina.d.ts" />
/// <reference path="./runtime-spawn-enums/granite-military-rnd.d.ts" />
/// <reference path="./runtime-spawn-enums/granite-military-storage.d.ts" />
/// <reference path="./runtime-spawn-enums/granite-residential-north.d.ts" />
/// <reference path="./runtime-spawn-enums/granite-tech-center.d.ts" />
/// <reference path="./runtime-spawn-enums/granite-underground.d.ts" />
/// <reference path="./runtime-spawn-enums/isolated.d.ts" />
/// <reference path="./runtime-spawn-enums/limestone.d.ts" />
/// <reference path="./runtime-spawn-enums/ocean.d.ts" />
/// <reference path="./runtime-spawn-enums/outskirts.d.ts" />
/// <reference path="./runtime-spawn-enums/paradise.d.ts" />
/// <reference path="./runtime-spawn-enums/plaza.d.ts" />
/// <reference path="./runtime-spawn-enums/sand.d.ts" />
/// <reference path="./runtime-spawn-enums/subsurface.d.ts" />
/// <reference path="./runtime-spawn-enums/tungsten.d.ts" />

/// <reference path="./types.d.ts" />
/// <reference path="./enums.d.ts" />
/// <reference path="./event-handler-signatures.d.ts" />
/* eslint-enable @typescript-eslint/triple-slash-reference */

declare namespace mod {
    /**
     * A dictionary of string keys. Values are opaque references to strings in the `strings.json` file, and can only be
     * used with the `mod.Message` function to construct a message object that displays the referenced string.
     *
     * ------------------------
     */
    export const stringkeys: Any;

    /**
     * A dictionary of strings. Values are the actual strings in the `strings.json` file, and can only be used in code
     * to compare or log to the console. They cannot be used with the `mod.Message` function.
     */
    export const strings: Any;

    /**
     * Adds a synchronous/awaitable execution delay in seconds.
     *
     * ------------------------
     * @param n - The number of seconds to wait (can be fractional).
     * @returns A promise that resolves when the delay is complete.
     */
    export function Wait(n: number): Promise<void>;

    /**
     * Sets the value of a Variable.
     * @param variable - The variable to set the value of.
     * @param value - The value to set the variable to.
     */
    export function SetVariable(variable: Variable, value: Any): void;

    /**
     * Sets a player to act independently. They will attempt to complete objectives, fire on enemy players, etc.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player to act independently. They will attempt to complete objectives, fire on enemy players, etc. (Only works for AI players)
     * @param player - The player to set the behavior for.
     */
    export function AIBattlefieldBehavior(player: Player): void;

    /**
     * Sets a player to defend an area around a location.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player to defend an area around a location. (Only works for AI players)
     * @param player - The player to set the behavior for.
     * @param defendPosition - The position to defend.
     * @param minDistance - The minimum distance from the defend position.
     * @param maxDistance - The maximum distance from the defend position.
     */
    export function AIDefendPositionBehavior(
        player: Player,
        defendPosition: Vector,
        minDistance: number,
        maxDistance: number
    ): void;

    /**
     * Sets a player's current position as idle point.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player's current position as idle point. (Only works for AI players)
     * @param player - The player to set the behavior for.
     */
    export function AIIdleBehavior(player: Player): void;

    /**
     * Sets a player to move to a location with a line of sight to a specific position.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player to move to a location with a line of sight to a specific position. (Only works for AI players)
     * @param player - The player to set the behavior for.
     * @param position - The position to move to.
     */
    export function AILOSMoveToBehavior(player: Player, position: Vector): void;

    /**
     * Sets a player a destination to move to.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player a destination to move to. (Only works for AI players)
     * @param player - The player to set the behavior for.
     * @param position - The position to move to.
     */
    export function AIMoveToBehavior(player: Player, position: Vector): void;

    /**
     * Sets a player to use parachute.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player to use parachute. (Only works for AI players)
     * @param player - The player to set the behavior for.
     */
    export function AIParachuteBehavior(player: Player): void;

    /**
     * Sets a player to move to a valid position on navmesh near a location.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player to move to a valid position on navmesh near a location. (Only works for AI players)
     * @param player - The player to set the behavior for.
     * @param position - The position to move to.
     */
    export function AIValidatedMoveToBehavior(player: Player, position: Vector): void;

    /**
     * Sets a player to patrol a waypoint.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player to patrol a waypoint. (Only works for AI players)
     * @param player - The player to set the behavior for.
     * @param waypointPath - The waypoint path to patrol.
     */
    export function AIWaypointIdleBehavior(player: Player, waypointPath: WaypointPath): void;

    /**
     * Trigger AI bots input for the duration. Up to 3 simultaneous inputs (3 channels)
     * @param player - The player.
     * @param input - The input.
     * @param duration - The duration.
     */
    export function SetAiInput(player: Player, input: AiInput, duration: number): void;

    /**
     * Use this on an AI Spawner to control whether AI soldiers spawned will leave the game after they are killed.
     *
     * Use this on a spawner to determine if AI soldiers spawned will leave the game after they are killed.
     * @param spawner - The spawner to set the behavior for.
     * @param enableUnspawnOnDead - Whether to enable or disable unspawning on death.
     */
    export function AISetUnspawnOnDead(spawner: Spawner, enableUnspawnOnDead: boolean): void;

    /**
     * Sets the time (in seconds) it takes for AI soldiers from the provided Spawner to unspawn after death.
     * @param spawner - The spawner.
     * @param delay - The delay.
     */
    export function SetUnspawnDelayInSeconds(spawner: Spawner, delay: number): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner to spawn the AI from.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner to spawn the AI from.
     * @param classToSpawn - The class of the AI to spawn.
     * @param name - The name of the AI to spawn.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, classToSpawn: SoldierClass, name: Message): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner to spawn the AI from.
     * @param classToSpawn - The class of the AI to spawn.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, classToSpawn: SoldierClass): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner to spawn the AI from.
     * @param name - The name of the AI to spawn.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, name: Message): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner to spawn the AI from.
     * @param team - The team to spawn the AI on.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, team: Team): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner to spawn the AI from.
     * @param classToSpawn - The class of the AI to spawn.
     * @param name - The name of the AI to spawn.
     * @param team - The team to spawn the AI on.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, classToSpawn: SoldierClass, name: Message, team: Team): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner to spawn the AI from.
     * @param classToSpawn - The class of the AI to spawn.
     * @param team - The team to spawn the AI on.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, classToSpawn: SoldierClass, team: Team): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner to spawn the AI from.
     * @param name - The name of the AI to spawn.
     * @param team - The team to spawn the AI on.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, name: Message, team: Team): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner.
     * @param soldierVariation - The soldier variation.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, soldierVariation: AIVariation): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner.
     * @param classToSpawn - The class to spawn.
     * @param soldierVariation - The soldier variation.
     */
    export function SpawnAIFromAISpawner(
        spawner: Spawner,
        classToSpawn: SoldierClass,
        soldierVariation: AIVariation
    ): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner.
     * @param classToSpawn - The class to spawn.
     * @param soldierVariation - The soldier variation.
     * @param name - The name.
     */
    export function SpawnAIFromAISpawner(
        spawner: Spawner,
        classToSpawn: SoldierClass,
        soldierVariation: AIVariation,
        name: Message
    ): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner.
     * @param classToSpawn - The class to spawn.
     * @param soldierVariation - The soldier variation.
     * @param name - The name.
     * @param team - The team.
     */
    export function SpawnAIFromAISpawner(
        spawner: Spawner,
        classToSpawn: SoldierClass,
        soldierVariation: AIVariation,
        name: Message,
        team: Team
    ): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner.
     * @param classToSpawn - The class to spawn.
     * @param soldierVariation - The soldier variation.
     * @param team - The team.
     */
    export function SpawnAIFromAISpawner(
        spawner: Spawner,
        classToSpawn: SoldierClass,
        soldierVariation: AIVariation,
        team: Team
    ): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner.
     * @param soldierVariation - The soldier variation.
     * @param name - The name.
     * @param team - The team.
     */
    export function SpawnAIFromAISpawner(
        spawner: Spawner,
        soldierVariation: AIVariation,
        name: Message,
        team: Team
    ): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner.
     * @param soldierVariation - The soldier variation.
     * @param team - The team.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, soldierVariation: AIVariation, team: Team): void;

    /**
     * Spawn one AI soldier from a specific AI Spawner.
     * @param spawner - The spawner.
     * @param soldierVariation - The soldier variation.
     * @param name - The name.
     */
    export function SpawnAIFromAISpawner(spawner: Spawner, soldierVariation: AIVariation, name: Message): void;

    /**
     * Unspawns all AIs who were spawned by a specific AI Spawner.
     * @param spawner - The spawner to unspawn the AI from.
     */
    export function UnspawnAllAIsFromAISpawner(spawner: Spawner): void;

    /**
     * Enables or disables shooting for AI.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Enables or disables shooting for AI. (Only works for AI players)
     * @param player - The player to enable shooting for.
     */
    export function AIEnableShooting(player: Player): void;

    /**
     * Enables or disables shooting for AI.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Enables or disables shooting for AI. (Only works for AI players)
     * @param player - The player to enable shooting for.
     * @param enable - Whether to enable or disable shooting.
     */
    export function AIEnableShooting(player: Player, enable: boolean): void;

    /**
     * Enables or disables targeting for AI. An AI unable to target cannot shoot, but will also not notice other soldiers.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Enables or disables targeting for AI. An AI unable to target cannot shoot, but will also not notice other soldiers (Only works for AI players)
     * @param player - The player to enable targeting for.
     */
    export function AIEnableTargeting(player: Player): void;

    /**
     * Enables or disables targeting for AI. An AI unable to target cannot shoot, but will also not notice other soldiers.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Enables or disables targeting for AI. An AI unable to target cannot shoot, but will also not notice other soldiers (Only works for AI players)
     * @param player - The player to enable targeting for.
     * @param enable - Whether to enable or disable targeting.
     */
    export function AIEnableTargeting(player: Player, enable: boolean): void;

    /**
     * Forces an AI player to fire or activate whatever weapon or gadget they are holding in their hands for a length of time.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     * @param player - The player to force fire.
     * @param fireDuration - The duration to force fire for.
     */
    export function AIForceFire(player: Player, fireDuration: number): void;

    /**
     * Tweak settings for a player's gadgets.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Tweak settings for a player's gadgets. (Only works for AI players)
     * @param player - The player to tweak gadget settings for.
     * @param applyUsageCriteria - Whether to apply usage criteria.
     * @param applyCoolDownAfterUse - Whether to apply cool down after use.
     * @param applyInaccuracy - Whether to apply inaccuracy.
     */
    export function AIGadgetSettings(
        player: Player,
        applyUsageCriteria: boolean,
        applyCoolDownAfterUse: boolean,
        applyInaccuracy: boolean
    ): void;

    /**
     * Sets a player's focus point, possibly asking it to fire at it.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player's focus point, possibly asking it to fire at it. (Only works for AI players)
     * @param player - The player to set the focus point for.
     * @param point - The point to set the focus point to.
     * @param isTarget - Whether the point is a target.
     */
    export function AISetFocusPoint(player: Player, point: Vector, isTarget: boolean): void;

    /**
     * Sets a player's move speed for MoveTo Behaviors.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player's move speed for MoveTo Behaviors. (Only works for AI players)
     * @param player - The player to set the move speed for.
     * @param moveSpeed - The move speed to set.
     */
    export function AISetMoveSpeed(player: Player, moveSpeed: MoveSpeed): void;

    /**
     * Sets a player's stance.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets a player's stance. (Only works for AI players)
     * @param player - The player to set the stance for.
     * @param stance - The stance to set.
     */
    export function AISetStance(player: Player, stance: Stance): void;

    /**
     * Sets player's current target.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets player's current target. (Only works for AI players)
     * @param aiPlayer - The AI player to set the target for.
     * @param targetPlayer - The target player to set.
     */
    export function AISetTarget(aiPlayer: Player, targetPlayer: Player): void;

    /**
     * Sets player's current target.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Sets player's current target. (Only works for AI players)
     * @param player - The player to set the target for.
     */
    export function AISetTarget(player: Player): void;

    /**
     * Gives a player the instruction to use a specific gadget on a target location or player.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Gives a player the instruction to use a specific gadget on a target location or player. (Only works for AI players)
     * @param player - The player to give the instruction to.
     * @param gadget - The gadget to use.
     * @param targetPos - The target position to use the gadget on.
     */
    export function AIStartUsingGadget(player: Player, gadget: Gadgets, targetPos: Vector): void;

    /**
     * Gives a player the instruction to use a specific gadget on a target location or player.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Gives a player the instruction to use a specific gadget on a target location or player. (Only works for AI players)
     * @param player - The player to give the instruction to.
     * @param gadget - The gadget to use.
     * @param targetPlayer - The target player to use the gadget on.
     */
    export function AIStartUsingGadget(player: Player, gadget: Gadgets, targetPlayer: Player): void;

    /**
     * Clears the player's gadget instructions.
     * This only works for AI players and will likely error and end the execution frame if used on a human player.
     *
     * Clears the player's gadget instructions. (Only works for AI players)
     * @param player - The player to clear the gadget instructions for.
     */
    export function AIStopUsingGadget(player: Player): void;

    /**
     * Sets the damage multiplier from AI players to human players.
     *
     * Sets the damage multiplier from AI players to actualy players.
     * @param damageMultiplier - The damage multiplier to set.
     */
    export function SetAIToHumanDamageModifier(damageMultiplier: number): void;

    /**
     * Finds or initializes an Array on a provided Variable, and stores a provided value in that Array at the specified index.
     * Just like with Javascript arrays, you don't need to initialize the array or create an empty array first.
     * You can actually set the value at any index, even beyond its current length, and it will be valid.
     * @param arrayVariable - The variable to find or initialize the array on.
     * @param arrayIndex - The index to store the value at.
     * @param value - The value to store in the array.
     */
    export function SetVariableAtIndex(arrayVariable: Variable, arrayIndex: number, value: Any): void;

    /**
     * Loads a music package to then be triggered with the `mod.PlayMusic` action.
     * Music packages must first be loaded (such as loading in all Battle Royale music using `mod.LoadMusic(mod.MusicPackages.BR)`).
     * It is advised to do this as early as possible to allow a few seconds of time for the music to load in.
     * Typically, you'd load it in during `OnGameModeStarted()`.
     * The way a music package is laid out, is that certain music events are designed to seamlessly transition into the next event.
     *
     * Loads a music package to then be triggered with the PlayMusic action.
     * @example
     * export async function OnGameModeStarted() {
     *     mod.LoadMusic(mod.MusicPackages.Core);
     *     mod.SetMusicParam(mod.MusicParams.Core_Amplitude, 1.3);
     * }
     *
     * function SomeFunctionInYourExperience(winningTeam: Team, losingTeam: Team) {
     *     mod.SetMusicParam(mod.MusicParams.Core_IsWinning, 1, winningTeam);
     *     mod.SetMusicParam(mod.MusicParams.Core_IsWinning, 0, losingTeam);
     *     mod.PlayMusic(mod.MusicEvents.Core_EndOfRound_Loop);
     * }
     * @param musicPackage - The music package to load.
     */
    export function LoadMusic(musicPackage: MusicPackages): void;

    /**
     * Plays a music event for all players.
     * You can play any music event that is part of the loaded music packages.
     * You do not need to stop an event before playing another event in the same package.
     * You can stop or pause music specifically for everyone or any team, squad, or player, even if it was previously playing for a larger audience,
     * by playing events like `mod.MusicEvents.Core_Stop` or `mod.MusicEvents.Gauntlet_Pause`, as long as its for the same music package.
     *
     * Triggers a music event.
     * @param musicEvent - The music event to play.
     */
    export function PlayMusic(musicEvent: MusicEvents): void;

    /**
     * Plays a music event for a specific team.
     * You do not need to stop an event before playing another event in the same package.
     * You can stop or pause music specifically for everyone or any team, squad, or player, even if it was previously playing for a larger audience,
     * by playing events like `mod.MusicEvents.Core_Stop` or `mod.MusicEvents.Gauntlet_Pause`, as long as its for the same music package.
     *
     * Triggers a music event.
     * @param musicEvent - The music event to play.
     * @param team - The team to play the music event for.
     */
    export function PlayMusic(musicEvent: MusicEvents, team: Team): void;

    /**
     * Plays a music event for a specific squad.
     * You do not need to stop an event before playing another event in the same package.
     * You can stop or pause music specifically for everyone or any team, squad, or player, even if it was previously playing for a larger audience,
     * by playing events like `mod.MusicEvents.Core_Stop` or `mod.MusicEvents.Gauntlet_Pause`, as long as its for the same music package.
     *
     * Triggers a music event.
     * @param musicEvent - The music event to play.
     * @param squad - The squad to play the music event for.
     */
    export function PlayMusic(musicEvent: MusicEvents, squad: Squad): void;

    /**
     * Plays a music event for a specific player.
     * You do not need to stop an event before playing another event in the same package.
     * You can stop or pause music specifically for everyone or any team, squad, or player, even if it was previously playing for a larger audience,
     * by playing events like `mod.MusicEvents.Core_Stop` or `mod.MusicEvents.Gauntlet_Pause`, as long as its for the same music package.
     *
     * Triggers a music event.
     * @param musicEvent - The music event to play.
     * @param player - The player to play the music event for.
     */
    export function PlayMusic(musicEvent: MusicEvents, player: Player): void;

    /**
     * Plays a 2D sound that was spawned via `mod.SpawnObject`, for a specific team.
     * Passing a 3D sound to this function will fail silently.
     *
     * Plays a sound using runtime spawner tech.
     * @example
     * // Spawned position and rotation for an SFX has no effect.
     * const sfx = mod.SpawnObject(RuntimeSpawn_Common.SFX_Gadgets_C4_Activate_OneShot2D, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SFX;
     * mod.PlaySound(sfx, 1.0, mod.GetTeam(1));
     * @param sound - The sound object to play.
     * @param amplitude - The amplitude of the sound.
     * @param team - The team to play the sound for.
     */
    export function PlaySound(sound: SFX, amplitude: number, team: Team): void;

    /**
     * Plays a 2D sound that was spawned via `mod.SpawnObject`, for a specific squad.
     * Passing a 3D sound to this function will fail silently.
     *
     * Plays a sound using runtime spawner tech.
     * @example
     * // Spawned position and rotation for an SFX has no effect.
     * const sfx = mod.SpawnObject(RuntimeSpawn_Common.SFX_Gadgets_C4_Activate_OneShot2D, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SFX;
     * mod.PlaySound(sfx, 1.0, mod.GetSquad(1, 1));
     * @param sound - The sound object to play.
     * @param amplitude - The amplitude of the sound.
     * @param squad - The squad to play the sound for.
     */
    export function PlaySound(sound: SFX, amplitude: number, squad: Squad): void;

    /**
     * Plays a 2D sound that was spawned via `mod.SpawnObject`, for a specific player.
     * Passing a 3D sound to this function will fail silently.
     *
     * Plays a sound using runtime spawner tech.
     * @example
     * // Spawned position and rotation for an SFX has no effect.
     * const sfx = mod.SpawnObject(RuntimeSpawn_Common.SFX_Gadgets_C4_Activate_OneShot2D, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SFX;
     * mod.PlaySound(sfx, 1.0, somePlayer);
     * @param sound - The sound object to play.
     * @param amplitude - The amplitude of the sound.
     * @param player - The player to play the sound for.
     */
    export function PlaySound(sound: SFX, amplitude: number, player: Player): void;

    /**
     * Plays a 2D sound that was spawned via `mod.SpawnObject`, for everyone.
     * Passing a 3D sound to this function will fail silently.
     *
     * Plays a sound using runtime spawner tech.
     * @example
     * // Spawned position and rotation for an SFX has no effect.
     * const sfx = mod.SpawnObject(RuntimeSpawn_Common.SFX_Gadgets_C4_Activate_OneShot2D, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SFX;
     * mod.PlaySound(sfx, 1.0);
     * @param sound - The sound object to play.
     * @param amplitude - The amplitude of the sound.
     */
    export function PlaySound(sound: SFX, amplitude: number): void;

    /**
     * Plays a 3D sound that was spawned via `mod.SpawnObject`, at a location, for a specific team.
     * Passing a 2D sound to this function will fail silently.
     *
     * Plays a sound using runtime spawner tech.
     * @example
     * // Spawned position and rotation for an SFX has no effect.
     * const sfx = mod.SpawnObject(RuntimeSpawn_Common.SFX_Gadgets_C4_Activate_OneShot2D, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SFX;
     * mod.PlaySound(sfx, 1.0, mod.CreateVector(100, -100, 200), 2.0, mod.GetTeam(1));
     * @param sound - The sound object to play.
     * @param amplitude - The amplitude of the sound.
     * @param location - The location to play the sound at.
     * @param attenuationRange - The attenuation range of the sound.
     * @param team - The team to play the sound for.
     */
    export function PlaySound(
        sound: SFX,
        amplitude: number,
        location: Vector,
        attenuationRange: number,
        team: Team
    ): void;

    /**
     * Plays a 3D sound that was spawned via `mod.SpawnObject`, at a location, for a specific squad.
     * Passing a 2D sound to this function will fail silently.
     *
     * Plays a sound using runtime spawner tech.
     * @example
     * // Spawned position and rotation for an SFX has no effect.
     * const sfx = mod.SpawnObject(RuntimeSpawn_Common.SFX_Gadgets_C4_Activate_OneShot2D, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SFX;
     * mod.PlaySound(sfx, 1.0, mod.CreateVector(100, -100, 200), 2.0, mod.GetSquad(1, 1));
     * @param sound - The sound object to play.
     * @param amplitude - The amplitude of the sound.
     * @param location - The location to play the sound at.
     * @param attenuationRange - The attenuation range of the sound.
     * @param squad - The squad to play the sound for.
     */
    export function PlaySound(
        sound: SFX,
        amplitude: number,
        location: Vector,
        attenuationRange: number,
        squad: Squad
    ): void;

    /**
     * Plays a 3D sound that was spawned via `mod.SpawnObject`, at a location, for a specific player.
     * Passing a 2D sound to this function will fail silently.
     *
     * Plays a sound using runtime spawner tech.
     * @example
     * // Spawned position and rotation for an SFX has no effect.
     * const sfx = mod.SpawnObject(RuntimeSpawn_Common.SFX_Gadgets_C4_Activate_OneShot2D, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SFX;
     * mod.PlaySound(sfx, 1.0, mod.CreateVector(100, -100, 200), 2.0, somePlayer);
     * @param sound - The sound object to play.
     * @param amplitude - The amplitude of the sound.
     * @param location - The location to play the sound at.
     * @param attenuationRange - The attenuation range of the sound.
     * @param player - The player to play the sound for.
     */
    export function PlaySound(
        sound: SFX,
        amplitude: number,
        location: Vector,
        attenuationRange: number,
        player: Player
    ): void;

    /**
     * Plays a 3D sound that was spawned via `mod.SpawnObject`, at a location, for everyone.
     * Passing a 2D sound to this function will fail silently.
     *
     * Plays a sound using runtime spawner tech.
     * @example
     * // Spawned position and rotation for an SFX has no effect.
     * const sfx = mod.SpawnObject(RuntimeSpawn_Common.SFX_Gadgets_C4_Activate_OneShot2D, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SFX;
     * mod.PlaySound(sfx, 1.0, mod.CreateVector(100, -100, 200), 2.0);
     * @param sound - The sound object to play
     * @param amplitude - The amplitude of the sound.
     * @param location - The location to play the sound at.
     * @param attenuationRange - The attenuation range of the sound.
     */
    export function PlaySound(sound: SFX, amplitude: number, location: Vector, attenuationRange: number): void;

    /**
     * Plays a voice-over event clip. VO flags Hotel and India only support a few select VO events.
     * @param voiceOver - The voice over.
     * @param event - The event.
     * @param flag - The flag.
     */
    export function PlayVO(voiceOver: VO, event: VoiceOverEvents2D, flag: VoiceOverFlags): void;

    /**
     * Plays a voice-over event clip. VO flags Hotel and India only support a few select VO events.
     * @param voiceOver - The voice over.
     * @param event - The event.
     * @param flag - The flag.
     * @param player - The player.
     */
    export function PlayVO(voiceOver: VO, event: VoiceOverEvents2D, flag: VoiceOverFlags, player: Player): void;

    /**
     * Plays a voice-over event clip. VO flags Hotel and India only support a few select VO events.
     * @param voiceOver - The voice over.
     * @param event - The event.
     * @param flag - The flag.
     * @param squad - The squad.
     */
    export function PlayVO(voiceOver: VO, event: VoiceOverEvents2D, flag: VoiceOverFlags, squad: Squad): void;

    /**
     * Plays a voice-over event clip. VO flags Hotel and India only support a few select VO events.
     * @param voiceOver - The voice over.
     * @param event - The event.
     * @param flag - The flag.
     * @param team - The team.
     */
    export function PlayVO(voiceOver: VO, event: VoiceOverEvents2D, flag: VoiceOverFlags, team: Team): void;

    /**
     * Updates any parameters that a music package might have.
     * @example
     * // This ensures that all core music will play their "winning" variants, if they have one.
     * mod.SetMusicParam(mod.MusicParams.Core_IsWinning, 1);
     * @param musicParam - The music parameter to update.
     * @param paramValue - The value to set the parameter to. Even if the music parameter’s name suggests that it’s a
     *                     boolean, you must still input a number value such as 0 or 1 (instead of false or true).
     */
    export function SetMusicParam(musicParam: MusicParams, paramValue: number): void;

    /**
     * Updates any parameters that a music package might have, for a specific team.
     *
     * Updates any parameters that a music package might have.
     * @example
     * // This ensures that all core music will play their "winning" variants, if they have one.
     * mod.SetMusicParam(mod.MusicParams.Core_IsWinning, 1);
     * @param musicParam - The music parameter to update.
     * @param paramValue - The value to set the parameter to. Even if the music parameter’s name suggests that it’s a
     *                     boolean, you must still input a number value such as 0 or 1 (instead of false or true).
     * @param team - The team to update the parameter for.
     */
    export function SetMusicParam(musicParam: MusicParams, paramValue: number, team: Team): void;

    /**
     * Updates any parameters that a music package might have, for a specific squad.
     *
     * Updates any parameters that a music package might have.
     * @example
     * // This ensures that all core music will play their "winning" variants, if they have one.
     * mod.SetMusicParam(mod.MusicParams.Core_IsWinning, 1);
     * @param musicParam - The music parameter to update.
     * @param paramValue - The value to set the parameter to. Even if the music parameter’s name suggests that it’s a
     *                     boolean, you must still input a number value such as 0 or 1 (instead of false or true).
     * @param squad - The squad to update the parameter for.
     */
    export function SetMusicParam(musicParam: MusicParams, paramValue: number, squad: Squad): void;

    /**
     * Updates any parameters that a music package might have, for a specific player.
     *
     * Updates any parameters that a music package might have.
     * @example
     * // This ensures that all core music will play their "winning" variants, if they have one.
     * mod.SetMusicParam(mod.MusicParams.Core_IsWinning, 1);
     * @param musicParam - The music parameter to update.
     * @param paramValue - The value to set the parameter to. Even if the music parameter’s name suggests that it’s a
     *                     boolean, you must still input a number value such as 0 or 1 (instead of false or true).
     * @param player - The player to update the parameter for.
     */
    export function SetMusicParam(musicParam: MusicParams, paramValue: number, player: Player): void;

    /**
     * Sets the amplitude of a given sound.
     * @param sound - The sound.
     * @param amplitude - The amplitude.
     * @param team - The team.
     */
    export function SetSoundAmplitude(sound: SFX, amplitude: number, team: Team): void;

    /**
     * Sets the amplitude of a given sound.
     * @param sound - The sound.
     * @param amplitude - The amplitude.
     * @param squad - The squad.
     */
    export function SetSoundAmplitude(sound: SFX, amplitude: number, squad: Squad): void;

    /**
     * Sets the amplitude of a given sound.
     * @param sound - The sound.
     * @param amplitude - The amplitude.
     * @param player - The player.
     */
    export function SetSoundAmplitude(sound: SFX, amplitude: number, player: Player): void;

    /**
     * Sets the amplitude of a given sound.
     * @param sound - The sound.
     * @param amplitude - The amplitude.
     */
    export function SetSoundAmplitude(sound: SFX, amplitude: number): void;

    /**
     * Stops a given sound for a specific team. A short delay is needed between stopping a sound and playing it again.
     *
     * Stops a given sound.
     * @param sound - The sound object to stop.
     * @param team - The team to stop the sound for.
     */
    export function StopSound(sound: SFX, team: Team): void;

    /**
     * Stops a given sound for a specific squad. A short delay is needed between stopping a sound and playing it again.
     *
     * Stops a given sound.
     * @param sound - The sound object to stop.
     * @param squad - The squad to stop the sound for.
     */
    export function StopSound(sound: SFX, squad: Squad): void;

    /**
     * Stops a given sound for a specific player. A short delay is needed between stopping a sound and playing it again.
     *
     * Stops a given sound.
     * @param sound - The sound object to stop.
     * @param player - The player to stop the sound for.
     */
    export function StopSound(sound: SFX, player: Player): void;

    /**
     * Stops a given sound for everyone. A short delay is needed between stopping a sound and playing it again.
     *
     * Stops a given sound.
     * @param sound - The sound object to stop.
     */
    export function StopSound(sound: SFX): void;

    /**
     * Unloads a music package that is already loaded.
     * This is almost never necessary. In official Battlefield modes, music is always loaded at the start, and it is never unloaded mid-match.
     * @param musicPackage - The music package to unload.
     */
    export function UnloadMusic(musicPackage: MusicPackages): void;

    /**
     * Sets CameraType for all players. CameraIndex optional.
     * @param cameraType - The camera type.
     */
    export function SetCameraTypeForAll(cameraType: Cameras): void;

    /**
     * Sets CameraType for all players. CameraIndex optional.
     * @param cameraType - The camera type.
     * @param cameraIndex - The camera index.
     */
    export function SetCameraTypeForAll(cameraType: Cameras, cameraIndex: number): void;

    /**
     * Sets CameraType for provided Player. CameraIndex optional.
     * @param player - The player.
     * @param cameraType - The camera type.
     */
    export function SetCameraTypeForPlayer(player: Player, cameraType: Cameras): void;

    /**
     * Sets CameraType for provided Player. CameraIndex optional.
     * @param player - The player.
     * @param cameraType - The camera type.
     * @param cameraIndex - The camera index.
     */
    export function SetCameraTypeForPlayer(player: Player, cameraType: Cameras, cameraIndex: number): void;

    /**
     * Set whether collision is enabled for the Free Camera. (Default true)
     * @param enabled - The enabled.
     */
    export function SetFreeCameraCollisionForAll(enabled: boolean): void;

    /**
     * Set whether collision is enabled for the Free Camera. (Default true)
     * @param player - The player.
     * @param enabled - The enabled.
     */
    export function SetFreeCameraCollisionForPlayer(player: Player, enabled: boolean): void;

    /**
     * Sets the spectating filters. SpectatingGroup sets the selectable players in the spectating UI. ownSquadOnly and ownTeamOnly limit whether a player can spectate other squads/teams after currently spectated one is eliminated
     * @param group - The group.
     * @param ownSquadOnly - The own squad only.
     * @param ownTeamOnly - The own team only.
     */
    export function SetSpectatingFiltersForAll(
        group: SpectatingGroup,
        ownSquadOnly: boolean,
        ownTeamOnly: boolean
    ): void;

    /**
     * Sets the spectating filters. SpectatingGroup sets the selectable players in the spectating UI. ownSquadOnly and ownTeamOnly limit whether a player can spectate other squads/teams after currently spectated one is eliminated
     * @param player - The player.
     * @param group - The group.
     * @param ownSquadOnly - The own squad only.
     * @param ownTeamOnly - The own team only.
     */
    export function SetSpectatingFiltersForPlayer(
        player: Player,
        group: SpectatingGroup,
        ownSquadOnly: boolean,
        ownTeamOnly: boolean
    ): void;

    /**
     * Set the FollowDistance, FollowHeight, and ShoulderOffset for the Third Person Camera. (Default 2.5, 0.2, 0.6)
     * @param followDistance - The follow distance.
     * @param followHeight - The follow height.
     * @param shoulderOffset - The shoulder offset.
     */
    export function SetThirdPersonCameraPositionForAll(
        followDistance: number,
        followHeight: number,
        shoulderOffset: number
    ): void;

    /**
     * Set the FollowDistance, FollowHeight, and ShoulderOffset for the Third Person Camera. (Default 2.5, 0.2, 0.6)
     * @param player - The player.
     * @param followDistance - The follow distance.
     * @param followHeight - The follow height.
     * @param shoulderOffset - The shoulder offset.
     */
    export function SetThirdPersonCameraPositionForPlayer(
        player: Player,
        followDistance: number,
        followHeight: number,
        shoulderOffset: number
    ): void;

    /**
     * Enables or disables a player-specific screen effect.
     * @param player - The player.
     * @param screenEffect - The screen effect.
     * @param enable - The enable.
     */
    export function EnableScreenEffect(player: Player, screenEffect: ScreenEffects, enable: boolean): void;

    /**
     * Customise parameters for ScreenEffects. Parameter values are shared to all players.
     * @param floatParameter - The float parameter.
     * @param newValue - The new value.
     */
    export function SetScreenEffectParameter(floatParameter: ScreenEffectFloatParameters, newValue: number): void;

    /**
     * Customise parameters for ScreenEffects. Parameter values are shared to all players.
     * @param boolParameter - The bool parameter.
     * @param newValue - The new value.
     */
    export function SetScreenEffectParameter(boolParameter: ScreenEffectBoolParameters, newValue: boolean): void;

    /**
     * Customise parameters for ScreenEffects. Parameter values are shared to all players.
     * @param vectorParameter - The vector parameter.
     * @param newValue - The new value.
     */
    export function SetScreenEffectParameter(vectorParameter: ScreenEffectVectorParameters, newValue: Vector): void;

    /**
     * Enables or disables a visual effect.
     * @param vfx - The vfx.
     * @param enable - The enable.
     */
    export function EnableVFX(vfx: VFX, enable: boolean): void;

    /**
     * Move a VFX to a new coordinate.
     * @param vfxID - The vfx id.
     * @param position - The position.
     * @param rotation - The rotation.
     */
    export function MoveVFX(vfxID: VFX, position: Vector, rotation: Vector): void;

    /**
     * Changes the color of a visual effect.
     * @param vfxID - The vfx id.
     * @param color - The color.
     */
    export function SetVFXColor(vfxID: VFX, color: Vector): void;

    /**
     * Changes the scale of a visual effect.
     * @param vfxID - The vfx id.
     * @param scale - The scale.
     */
    export function SetVFXScale(vfxID: VFX, scale: number): void;

    /**
     * Changes the speed of a visual effect.
     * @param vfxID - The vfx id.
     * @param speed - The speed.
     */
    export function SetVFXSpeed(vfxID: VFX, speed: number): void;

    /**
     * Cause an emplacement spawner to spawn an emplacement of the type it is currently set to.
     * @param emplacementSpawner - The emplacement spawner.
     */
    export function ForceEmplacementSpawnerSpawn(emplacementSpawner: EmplacementSpawner): void;

    /**
     * Enables or disables the feature to destroy emplacement left outside of the combat area.
     * @param emplacementSpawner - The emplacement spawner.
     * @param enabled - The enabled.
     */
    export function SetEmplacementSpawnerAbandonVehicleOutOfCombatArea(
        emplacementSpawner: EmplacementSpawner,
        enabled: boolean
    ): void;

    /**
     * Enables or disables the feature to destroy abandoned emplacements.
     * @param emplacementSpawner - The emplacement spawner.
     * @param enabled - The enabled.
     */
    export function SetEmplacementSpawnerApplyDamageToAbandonVehicle(
        emplacementSpawner: EmplacementSpawner,
        enabled: boolean
    ): void;

    /**
     * Enables or Disables automatic emplacement respawning from the emplacement spawner.
     * @param emplacementSpawner - The emplacement spawner.
     * @param enabled - The enabled.
     */
    export function SetEmplacementSpawnerAutoSpawn(emplacementSpawner: EmplacementSpawner, enabled: boolean): void;

    /**
     * Sets the distance from the nearest player for an emplacement to consider itself abandoned.
     * @param emplacementSpawner - The emplacement spawner.
     * @param keepAliveAbandonedRadius - The keep alive abandoned radius.
     */
    export function SetEmplacementSpawnerKeepAliveAbandonRadius(
        emplacementSpawner: EmplacementSpawner,
        keepAliveAbandonedRadius: number
    ): void;

    /**
     * Sets the delay after destruction before an emplacement automatically respawn, if the feature is activated.
     * @param emplacementSpawner - The emplacement spawner.
     * @param respawnTime - The respawn time.
     */
    export function SetEmplacementSpawnerRespawnTime(emplacementSpawner: EmplacementSpawner, respawnTime: number): void;

    /**
     * Sets the distance its enplacement spawner for an emplacement to consider itself abandoned.
     * @param emplacementSpawner - The emplacement spawner.
     * @param keepAliveSpawnerRadius - The keep alive spawner radius.
     */
    export function SetEmplacementSpawnerSpawnerRadius(
        emplacementSpawner: EmplacementSpawner,
        keepAliveSpawnerRadius: number
    ): void;

    /**
     * Sets the time left idle before an emplacement is considered abandoned.
     * @param emplacementSpawner - The emplacement spawner.
     * @param timeUntilAbandon - The time until abandon.
     */
    export function SetEmplacementSpawnerTimeUntilAbandon(
        emplacementSpawner: EmplacementSpawner,
        timeUntilAbandon: number
    ): void;

    /**
     * Sets the type of emplacement that will spawn from the emplacement spawner.
     * Note: This currently does not work and emplacement spawners will always spawn the `StationaryEmplacements.BGM71TOW`.
     * @param emplacementSpawner - The emplacement spawner to set the type of.
     * @param emplacementType - The type of emplacement to set.
     */
    export function SetEmplacementSpawnerType(
        emplacementSpawner: EmplacementSpawner,
        emplacementType: StationaryEmplacements
    ): void;

    /**
     * Sends Portal Log to the admin client of the current session when hosting via "Host" (Dedicated Server). For "Host Locally," Portal Log is always available locally, so this will do nothing. Writes to PortalLog.txt on the admin's client. If admin doesn't exist, this will do nothing. Quota applies for valid log sends per session.
     */
    export function SendPortalLogToAdmin(): void;

    /**
     * Force spawns all players in the deploy screen.
     */
    export function DeployAllPlayers(): void;

    /**
     * Enables or disables spawning from the deploy screen for all players.
     * @param enablePlayerDeploy - The enable player deploy.
     */
    export function EnableAllPlayerDeploy(enablePlayerDeploy: boolean): void;

    /**
     * Enables or disables the ability for a target player to deploy.
     * @param player - The player.
     * @param deployAllowed - The deploy allowed.
     */
    export function EnablePlayerDeploy(player: Player, deployAllowed: boolean): void;

    /**
     * Overrides the time to redeploy for a target player. The redeploy time must be set to a value between 0 and 60 seconds.
     * @param player - The player.
     * @param redeployTime - The redeploy time.
     */
    export function SetRedeployTime(player: Player, redeployTime: number): void;

    /**
     * Undeploys all players that are alive on the battlefield back to the deploy screen.
     */
    export function UndeployAllPlayers(): void;

    /**
     * Undeploys a target player that is alive on the battlefield back to the deploy screen.
     * Note: This will not kill the player, so `mod.SoldierStateBool.IsAlive` will remain true and `mod.SoldierStateBool.IsDead` will remain false.
     * @param player - The player to undeploy.
     */
    export function UndeployPlayer(player: Player): void;

    /**
     * Ends the current gamemode and designates the provided Player or Team as the winner. The gamemode ends in draw if Team is set to 0.
     * @param player - The player.
     */
    export function EndGameMode(player: Player): void;

    /**
     * Ends the current gamemode and designates the provided Player or Team as the winner. The gamemode ends in draw if Team is set to 0.
     * @param team - The team.
     */
    export function EndGameMode(team: Team): void;

    /**
     * Pauses or unpauses the gamemode timer based on the provided boolean input.
     * @param pauseTimer - The pause timer.
     */
    export function PauseGameModeTime(pauseTimer: boolean): void;

    /**
     * Resets the gamemode time to its starting value.
     * Note: This currently does not work and will not reset the gamemode time.
     */
    export function ResetGameModeTime(): void;

    /**
     * Signals the RingOfFire to start shrinking.
     * @param ringOfFire - The ring of fire.
     */
    export function RingOfFireStart(ringOfFire: RingOfFire): void;

    /**
     * Enables of disables friendly fire.
     * @param enableFriendlyFire - The enable friendly fire.
     */
    export function SetFriendlyFire(enableFriendlyFire: boolean): void;

    /**
     * Sets the type of criteria used to check the score for winning teams.
     * @param criteria - The criteria.
     */
    export function SetGameModeCriteria(criteria: ScoreCriteria): void;

    /**
     * Sets the Initial Score for teams.
     * @param team - The team.
     * @param initialscore - The initialscore.
     */
    export function SetGameModeInitialScore(team: Team, initialscore: number): void;

    /**
     * Sets the Initial Score for teams.
     * @param team - The team.
     * @param initialscore - The initialscore.
     * @param gameStageType - The game stage type.
     */
    export function SetGameModeInitialScore(team: Team, initialscore: number, gameStageType: GameStageType): void;

    /**
     * Sets the gamemode score of the provided Player or Team.
     * @param team - The team.
     * @param newScore - The new score.
     */
    export function SetGameModeScore(team: Team, newScore: number): void;

    /**
     * Sets the gamemode score of the provided Player or Team.
     * @param player - The player.
     * @param newScore - The new score.
     */
    export function SetGameModeScore(player: Player, newScore: number): void;

    /**
     * Sets the gamemode score of the provided Player or Team.
     * @param team - The team.
     * @param newScore - The new score.
     * @param gameStageType - The game stage type.
     */
    export function SetGameModeScore(team: Team, newScore: number, gameStageType: GameStageType): void;

    /**
     * Sets the gamemode score of the provided Player or Team.
     * @param player - The player.
     * @param newScore - The new score.
     * @param gameStageType - The game stage type.
     */
    export function SetGameModeScore(player: Player, newScore: number, gameStageType: GameStageType): void;

    /**
     * Sets the gamemode target score used to determine victory.
     * @param newScore - The new score.
     */
    export function SetGameModeTargetScore(newScore: number): void;

    /**
     * Sets the gamemode target score used to determine victory.
     * @param team - The team.
     * @param newScore - The new score.
     */
    export function SetGameModeTargetScore(team: Team, newScore: number): void;

    /**
     * Sets the gamemode target score used to determine victory.
     * @param team - The team.
     * @param newScore - The new score.
     * @param gameStageType - The game stage type.
     */
    export function SetGameModeTargetScore(team: Team, newScore: number, gameStageType: GameStageType): void;

    /**
     * Sets the duration of the game in seconds.
     * @param newTimeLimit - The new time limit.
     */
    export function SetGameModeTimeLimit(newTimeLimit: number): void;

    /**
     * Sets a HQ to a specific Team.
     * @param hq - The hq.
     * @param team - The team.
     */
    export function SetHQTeam(hq: HQ, team: Team): void;

    /**
     * Sets the damage dealt by the RingOfFire to players caught.
     * @param ringOfFireId - The ring of fire id.
     * @param ringOfFireDamageAmount - The ring of fire damage amount.
     */
    export function SetRingOfFireDamageAmount(ringOfFireId: RingOfFire, ringOfFireDamageAmount: number): void;

    /**
     * Sets the duration the RingOfFire remains stable before Shrinking again.
     * @param ringOfFireId - The ring of fire id.
     * @param ringOfFireStableTime - The ring of fire stable time.
     */
    export function SetRingOfFireStableTime(ringOfFireId: RingOfFire, ringOfFireStableTime: number): void;

    /**
     * Apply impulse and damage to objects within set radius of given point. Impulse direction from center point, unless specified with ImpulseDirection
     * @param center - The center.
     * @param radius - The radius.
     * @param impulseStrength - The impulse strength.
     * @param damageAmount - The damage amount.
     */
    export function ApplyAreaImpulseAndDamage(
        center: Vector,
        radius: number,
        impulseStrength: number,
        damageAmount: number
    ): void;

    /**
     * Apply impulse and damage to objects within set radius of given point. Impulse direction from center point, unless specified with ImpulseDirection
     * @param center - The center.
     * @param radius - The radius.
     * @param impulseStrength - The impulse strength.
     * @param damageAmount - The damage amount.
     * @param impulseDirection - The impulse direction.
     */
    export function ApplyAreaImpulseAndDamage(
        center: Vector,
        radius: number,
        impulseStrength: number,
        damageAmount: number,
        impulseDirection: Vector
    ): void;

    /**
     * Apply one off damage through DamageVolume  (optional impulse direction and magnitude override)
     * @param damageVolume - The damage volume.
     * @param damage - The damage.
     * @param impulseDirection - The impulse direction.
     * @param impulseMagnitude - The impulse magnitude.
     */
    export function ApplyDamageVolume(
        damageVolume: DamageVolume,
        damage: number,
        impulseDirection: Vector,
        impulseMagnitude: number
    ): void;

    /**
     * Apply one off damage through DamageVolume  (optional impulse direction and magnitude override)
     * @param damageVolume - The damage volume.
     * @param damage - The damage.
     */
    export function ApplyDamageVolume(damageVolume: DamageVolume, damage: number): void;

    /**
     * Apply impulse  with given world position, direction and magnitude
     * @param vehicle - The vehicle.
     * @param worldPosition - The world position.
     * @param direction - The direction.
     * @param magnitude - The magnitude.
     */
    export function ApplyImpulse(vehicle: Vehicle, worldPosition: Vector, direction: Vector, magnitude: number): void;

    /**
     * Balances Team1 and Team2 while maintaining squad compositions, requires matching team and squad capacities.
     */
    export function AutoBalanceTeams(): void;

    /**
     * Using this command prevents anyone from joining this server. There is no way to undo this at the time.
     */
    export function DisablePlayerJoin(): void;

    /**
     * Enables or disables an area trigger. This will prevent the specific Event from being fired.
     * @param areaTrigger - The area trigger.
     * @param enable - The enable.
     */
    export function EnableAreaTrigger(areaTrigger: AreaTrigger, enable: boolean): void;

    /**
     * Enables or disables an interact point.
     * @param interactPoint - The interact point.
     * @param enable - The enable.
     */
    export function EnableInteractPoint(interactPoint: InteractPoint, enable: boolean): void;

    /**
     * Enables OnSpatialObjectDestroyed event for this SpatialObject
     * @param object - The object.
     * @param enabled - The enabled.
     */
    export function EnableSpatialObjectDestroyedEvent(object: SpatialObject, enabled: boolean): void;

    /**
     * Enables the Water object.
     * @param enabled - The enabled.
     */
    export function EnableWater(enabled: boolean): void;

    /**
     * Starts a FadeIn for the given target, with a transition time in seconds.
     * @param fadeType - The fade type.
     * @param fadeInSeconds - The fade in seconds.
     * @param player - The player.
     */
    export function FadeIn(fadeType: FadeTypes, fadeInSeconds: number, player: Player): void;

    /**
     * Starts a FadeIn for the given target, with a transition time in seconds.
     * @param fadeType - The fade type.
     * @param fadeInSeconds - The fade in seconds.
     * @param team - The team.
     */
    export function FadeIn(fadeType: FadeTypes, fadeInSeconds: number, team: Team): void;

    /**
     * Starts a FadeIn for the given target, with a transition time in seconds.
     * @param fadeType - The fade type.
     * @param fadeInSeconds - The fade in seconds.
     * @param squad - The squad.
     */
    export function FadeIn(fadeType: FadeTypes, fadeInSeconds: number, squad: Squad): void;

    /**
     * Starts a FadeIn for the given target, with a transition time in seconds.
     * @param fadeType - The fade type.
     * @param fadeInSeconds - The fade in seconds.
     */
    export function FadeIn(fadeType: FadeTypes, fadeInSeconds: number): void;

    /**
     * Starts a FadeOut for the given target, with a transition time in seconds.
     * @param fadeType - The fade type.
     * @param fadeOutSeconds - The fade out seconds.
     * @param player - The player.
     */
    export function FadeOut(fadeType: FadeTypes, fadeOutSeconds: number, player: Player): void;

    /**
     * Starts a FadeOut for the given target, with a transition time in seconds.
     * @param fadeType - The fade type.
     * @param fadeOutSeconds - The fade out seconds.
     * @param team - The team.
     */
    export function FadeOut(fadeType: FadeTypes, fadeOutSeconds: number, team: Team): void;

    /**
     * Starts a FadeOut for the given target, with a transition time in seconds.
     * @param fadeType - The fade type.
     * @param fadeOutSeconds - The fade out seconds.
     * @param squad - The squad.
     */
    export function FadeOut(fadeType: FadeTypes, fadeOutSeconds: number, squad: Squad): void;

    /**
     * Starts a FadeOut for the given target, with a transition time in seconds.
     * @param fadeType - The fade type.
     * @param fadeOutSeconds - The fade out seconds.
     */
    export function FadeOut(fadeType: FadeTypes, fadeOutSeconds: number): void;

    /**
     * Sends a move instruction to the Golmud Railway train.
     * @param moveCommand - The move command.
     */
    export function GolmudTrainSendMoveCommand(moveCommand: GolmudTrainMoveCommands): void;

    /**
     * Request the system to evaluate if a straight line between two points is interrupted or not.
     * Use `OnRayCastHit` and `OnRayCastMissed` events to get the result.
     * Note: The events do not provide any data to easily attribute the hit or miss to a specific cast ray.
     *
     * Request the system to evaluate if a straight line between two points is interupted or not. Use OnRayCastHit and OnRayCastMissed to read the result. Optional Raycast filter support combination of PhysicsCollisionCategory enum.
     * @param player - The player to cast the ray from.
     * @param start - The start vector of the ray.
     * @param stop - The stop vector of the ray.
     */
    export function RayCast(player: Player, start: Vector, stop: Vector): void;

    /**
     * Request the system to evaluate if a straight line between two points is interupted or not. Use OnRayCastHit and OnRayCastMissed to read the result. Optional Raycast filter support combination of PhysicsCollisionCategory enum.
     * @param player - The player.
     * @param start - The start.
     * @param arg2 - The arg2.
     * @param raycastFilter - The raycast filter.
     */
    export function RayCast(player: Player, start: Vector, arg2: Vector, raycastFilter: RaycastFilter): void;

    /**
     * Request the system to evaluate if a straight line between two points is interrupted or not.
     * Use `OnRayCastHit` and `OnRayCastMissed` events to get the result.
     * Note: The events do not provide any data to easily attribute the hit or miss to a specific cast ray.
     * Note: The `OnRayCastHit` and `OnRayCastMissed` events will always provide a `player` argument, which is likely to be invalid if a ray is cast with this function.
     *
     * Request the system to evaluate if a straight line between two points is interupted or not. Use OnRayCastHit and OnRayCastMissed to read the result. Optional Raycast filter support combination of PhysicsCollisionCategory enum.
     * @param start - The start vector of the ray.
     * @param stop - The stop vector of the ray.
     */
    export function RayCast(start: Vector, stop: Vector): void;

    /**
     * Request the system to evaluate if a straight line between two points is interupted or not. Use OnRayCastHit and OnRayCastMissed to read the result. Optional Raycast filter support combination of PhysicsCollisionCategory enum.
     * @param start - The start.
     * @param stop - The stop.
     * @param raycastFilter - The raycast filter.
     */
    export function RayCast(start: Vector, stop: Vector, raycastFilter: RaycastFilter): void;

    /**
     * Enable/disable ALL filters on a RaycastFilter
     * @param filter - The filter.
     * @param enable - The enable.
     */
    export function SetAllRaycastFilters(filter: RaycastFilter, enable: boolean): void;

    /**
     * Enables or disables different functionalities of a BlockingSphere object. This determines what happens to objects within its radius.
     * @param blockingSphere - The blocking sphere.
     * @param parameter - The parameter.
     * @param enabled - The enabled.
     */
    export function SetBlockingSphereBoolParam(
        blockingSphere: BlockingSphere,
        parameter: BlockingSphereBoolParam,
        enabled: boolean
    ): void;

    /**
     * Sets the radius of a BlockingSphere. This determines the range of influence of all of its enabled functionalities.
     * @param blockingSphere - The blocking sphere.
     * @param newRadius - The new radius.
     */
    export function SetBlockingSphereRadius(blockingSphere: BlockingSphere, newRadius: number): void;

    /**
     * Enable/disable filter on a RaycastFilter
     * @param filter - The filter.
     * @param filterEnum - The filter enum.
     * @param enable - The enable.
     */
    export function SetRaycastFilter(filter: RaycastFilter, filterEnum: RaycastFilters, enable: boolean): void;

    /**
     * Sets the target player's team.
     * @param player - The player.
     * @param team - The team.
     */
    export function SetTeam(player: Player, team: Team): void;

    /**
     * Enables or Disables any effect from a designated VL7Cloud object.
     * @param vl7Cloud - The vl7 cloud.
     * @param screenEffect - The screen effect.
     * @param soldierEffect - The soldier effect.
     * @param visualEffect - The visual effect.
     */
    export function SetVL7CloudEffects(
        vl7Cloud: VL7Cloud,
        screenEffect: boolean,
        soldierEffect: boolean,
        visualEffect: boolean
    ): void;

    /**
     * Sets the Water beaufort Scale.
     * @param beaufortscale - The beaufortscale.
     */
    export function SetWaterBeaufortScale(beaufortscale: number): void;

    /**
     * Sets the water height.
     * @param waterlevel - The waterlevel.
     */
    export function SetWaterLevel(waterlevel: number): void;

    /**
     * Sets the Water wave amplitude.
     * @param waveamplitude - The waveamplitude.
     */
    export function SetWaterWaveAmplitude(waveamplitude: number): void;

    /**
     * Spawns a weapon or gadget at a LootSpawner.
     * @param lootSpawner - The loot spawner.
     * @param ammo - The ammo.
     */
    export function SpawnLoot(lootSpawner: LootSpawner, ammo: AmmoTypes): void;

    /**
     * Spawns a weapon or gadget at a LootSpawner.
     * @param lootSpawner - The loot spawner.
     * @param weapon - The weapon.
     */
    export function SpawnLoot(lootSpawner: LootSpawner, weapon: Weapons): void;

    /**
     * Spawns a weapon or gadget at a LootSpawner.
     * @param lootSpawner - The loot spawner.
     * @param gadget - The gadget.
     */
    export function SpawnLoot(lootSpawner: LootSpawner, gadget: Gadgets): void;

    /**
     * Spawns a weapon or gadget at a LootSpawner.
     * @param lootSpawner - The loot spawner.
     * @param armor - The armor.
     */
    export function SpawnLoot(lootSpawner: LootSpawner, armor: ArmorTypes): void;

    /**
     * Switches players on TeamA and TeamB. Both teams must have the same Human and Bot count.
     * @param teamA - The team a.
     * @param teamB - The team b.
     */
    export function SwitchTeams(teamA: Team, teamB: Team): void;

    /**
     * Removes all existing loot from the world.
     */
    export function UnspawnAllLoot(): void;

    /**
     * Unspawn an Object spawned using SpawnObject.
     * @param obj - The obj.
     */
    export function UnspawnObject(obj: mod.Object): void;

    /**
     * Deals a provided amount of damage to a target player. Can optionally specify damage giver..
     * @param player - The player.
     * @param damageAmount - The damage amount.
     */
    export function DealDamage(player: Player, damageAmount: number): void;

    /**
     * Deals a provided amount of damage to a target player. Can optionally specify damage giver..
     * @param player - The player.
     * @param damageAmount - The damage amount.
     * @param damageGiver - The damage giver.
     */
    export function DealDamage(player: Player, damageAmount: number, damageGiver: Player): void;

    /**
     * Deals a provided amount of damage to a target player. Can optionally specify damage giver..
     * @param vehicle - The vehicle.
     * @param damageAmount - The damage amount.
     */
    export function DealDamage(vehicle: Vehicle, damageAmount: number): void;

    /**
     * Revives a target player who is in the mandown state.
     * @param player - The player.
     */
    export function ForceRevive(player: Player): void;

    /**
     * Instantly adds a given amount of health to the target player. Can optionally specify healing player.
     * @param player - The player.
     * @param healAmount - The heal amount.
     */
    export function Heal(player: Player, healAmount: number): void;

    /**
     * Instantly adds a given amount of health to the target player. Can optionally specify healing player.
     * @param player - The player.
     * @param healAmount - The heal amount.
     * @param giver - The giver.
     */
    export function Heal(player: Player, healAmount: number, giver: Player): void;

    /**
     * Instantly adds a given amount of health to the target player. Can optionally specify healing player.
     * @param vehicle - The vehicle.
     * @param repairAmount - The repair amount.
     */
    export function Heal(vehicle: Vehicle, repairAmount: number): void;

    /**
     * Kills a target player (skips the Mandown state).
     * @param player - The player.
     */
    export function Kill(player: Player): void;

    /**
     * Kills a target player (skips the Mandown state).
     * @param vehicle - The vehicle.
     */
    export function Kill(vehicle: Vehicle): void;

    /**
     * Applies an effect to a soldier based on a passed-in player.
     * @param player - The player.
     * @param soldierEffects - The soldier effects.
     * @param isEnabled - The is enabled.
     */
    export function SetSoldierEffect(player: Player, soldierEffects: SoldierEffects, isEnabled: boolean): void;

    /**
     * Spots a target Player for all players for a specified duration of time (in seconds).
     * @param targetplayer - The targetplayer.
     * @param duration - The duration.
     * @param spotStatus - The spot status.
     */
    export function SpotTarget(targetplayer: Player, duration: number, spotStatus: SpotStatus): void;

    /**
     * Spots a target Player for all players for a specified duration of time (in seconds).
     * @param targetPlayer - The target player.
     * @param spotterPlayer - The spotter player.
     * @param duration - The duration.
     * @param spotStatus - The spot status.
     */
    export function SpotTarget(
        targetPlayer: Player,
        spotterPlayer: Player,
        duration: number,
        spotStatus: SpotStatus
    ): void;

    /**
     * Spots a target Player for all players for a specified duration of time (in seconds).
     * @param targetplayer - The targetplayer.
     * @param spotStatus - The spot status.
     */
    export function SpotTarget(targetplayer: Player, spotStatus: SpotStatus): void;

    /**
     * Spots a target Player for all players for a specified duration of time (in seconds).
     * @param targetPlayer - The target player.
     * @param spotterPlayer - The spotter player.
     * @param duration - The duration.
     */
    export function SpotTarget(targetPlayer: Player, spotterPlayer: Player, duration: number): void;

    /**
     * Spots a target Player for all players for a specified duration of time (in seconds).
     * @param targetplayer - The targetplayer.
     * @param duration - The duration.
     */
    export function SpotTarget(targetplayer: Player, duration: number): void;

    /**
     * Gradually modifies the value of a Variable at a specified rate (value/second) until it reaches the provided limit.
     * @param variable - The variable.
     * @param limit - The limit.
     * @param deltaPerSecond - The delta per second.
     */
    export function ChaseVariableAtRate(variable: Variable, limit: number, deltaPerSecond: number): void;

    /**
     * Gradually modifies the value of a Variable over time (in seconds). The variable's value will reach the limit at the end of the interval.
     * @param variable - The variable.
     * @param limit - The limit.
     * @param durationSeconds - The duration seconds.
     */
    export function ChaseVariableOverTime(variable: Variable, limit: number, durationSeconds: number): void;

    /**
     * Calls a javascript action function.
     * @param actionName - The action name.
     * @param actionArg0 - The action arg0.
     * @param actionArg1 - The action arg1.
     */
    export function JsAction(actionName: string, actionArg0: Any, actionArg1: Any): void;

    /**
     * Stops an in-progress tracking of a Variable from the ChaseVariableOverTime or ChaseVariableAtRate blocks, leaving it at its current value.
     * @param variable - The variable.
     */
    export function StopChasingVariable(variable: Variable): void;

    /**
     * Enables or disables deploying on provided capture point for the team that owns it.
     * @param capturePoint - The capture point.
     * @param enableDeploying - The enable deploying.
     */
    export function EnableCapturePointDeploying(capturePoint: CapturePoint, enableDeploying: boolean): void;

    /**
     * Sets the capturing time for target capture point to the provided number.
     * @param capturePoint - The capture point.
     * @param capturingTime - The capturing time.
     */
    export function SetCapturePointCapturingTime(capturePoint: CapturePoint, capturingTime: number): void;

    /**
     * Sets the neutralization time for target capture point  to the provided number.
     * @param capturePoint - The capture point.
     * @param neutralizationTime - The neutralization time.
     */
    export function SetCapturePointNeutralizationTime(capturePoint: CapturePoint, neutralizationTime: number): void;

    /**
     * Change the team controling a capture point.
     * @param capturePoint - The capture point.
     * @param team - The team.
     */
    export function SetCapturePointOwner(capturePoint: CapturePoint, team: Team): void;

    /**
     * Sets the capture time multiplier for target capture point to the provided number.
     * @param capturePoint - The capture point.
     * @param multiplier - The multiplier.
     */
    export function SetMaxCaptureMultiplier(capturePoint: CapturePoint, multiplier: number): void;

    /**
     * Enables or disables a headquater.
     * @param hq - The HQ object.
     * @param enable - Whether to enable or disable the HQ.
     */
    export function EnableHQ(hq: HQ, enable: boolean): void;

    /**
     * Enables or disables the provided objective.
     * @param objective - The objective object.
     * @param enable - Whether to enable or disable the objective.
     */
    export function EnableGameModeObjective(objective: CapturePoint | HQ | Sector | MCOM, enable: boolean): void;

    /**
     * Forces the bomb drop to be dropped from its carrier.
     * @param bomb - The bomb.
     */
    export function ForceBombDrop(bomb: Bomb): void;

    /**
     * Force resets the bomb to its initial location.
     * @param bomb - The bomb.
     */
    export function ForceBombReset(bomb: Bomb): void;

    /**
     * Forces the bomb to spawn at the original location.
     * @param bomb - The bomb.
     */
    export function ForceBombSpawn(bomb: Bomb): void;

    /**
     * Forces the bomb to unspawn.
     * @param bomb - The bomb.
     */
    export function ForceBombUnspawn(bomb: Bomb): void;

    /**
     * Gives the Bomb to the chosen Player.
     * @param player - The player.
     * @param bomb - The bomb.
     */
    export function GiveBombToPlayer(player: Player, bomb: Bomb): void;

    /**
     * Sets the fuse time for when the bomb is dropped to the ground before it blows up.
     * @param bomb - The bomb.
     * @param dropfusetime - The dropfusetime.
     */
    export function SetBombDropFuseTime(bomb: Bomb, dropfusetime: number): void;

    /**
     * Changes the Team that can pick-up the bomb.
     * @param bomb - The bomb.
     * @param team - The team.
     */
    export function SetBombTeam(bomb: Bomb, team: Team): void;

    /**
     * Sets the world Icon global visibility, if set to enabled all teams can see the bomb carrier Icon, if set to disabled only the attacking team can.
     * @param bomb - The bomb.
     * @param Enabled - The enabled.
     */
    export function SetBombWorldIconGlobalVisibility(bomb: Bomb, Enabled: boolean): void;

    /**
     * Sets the MCOM arm type, if set to default anyone on the opposing team can arm it, otherwise only the bomb carrier can.
     * @param mcom - The mcom.
     * @param mcomarmtype - The mcomarmtype.
     */
    export function SetMCOMArmType(mcom: MCOM, mcomarmtype: MCOMArmType): void;

    /**
     * Determines the time needed by MCOM.
     * @param mCOM - The m com.
     * @param fuseTime - The fuse time.
     */
    export function SetMCOMFuseTime(mCOM: MCOM, fuseTime: number): void;

    /**
     * Sets the ownership of the MCOM, swapping teams will flip who can plant and defuse. Only allows for Neutral, Team1 and Team2.
     * @param mcom - The mcom.
     * @param team - The team.
     */
    export function SetMCOMOwner(mcom: MCOM, team: Team): void;

    /**
     * Force a specific to deploy.
     * @param player - The player.
     */
    export function DeployPlayer(player: Player): void;

    /**
     * Determines if players are spawned automatically or not.
     * @param spawnModes - The spawn modes.
     */
    export function SetSpawnMode(spawnModes: SpawnModes): void;

    /**
     * Force Deploy a soldier from a specific spawn point.
     * @example
     * const spawnPoint = mod.SpawnObject(RuntimeSpawn_Common.PlayerSpawner, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SpawnPoint;
     * const spawnPointId = mod.GetObjId(spawnPoint);
     * mod.SpawnPlayerFromSpawnPoint(player, spawnPointId);
     * @param player - The player to spawn.
     * @param spawnPointId - The id of the spawn point to spawn the player from.
     */
    export function SpawnPlayerFromSpawnPoint(player: Player, spawnPointId: number): void;

    /**
     * Force Deploy a soldier from a specific spawn point.
     * @example
     * const spawnPoint = mod.SpawnObject(RuntimeSpawn_Common.PlayerSpawner, mod.CreateVector(0, 0, 0), mod.CreateVector(0, 0, 0)) as mod.SpawnPoint;
     * mod.SpawnPlayerFromSpawnPoint(player, spawnPoint);
     * @param player - The player to spawn.
     * @param spawnPoint - The spawn point to spawn the player from.
     */
    export function SpawnPlayerFromSpawnPoint(player: Player, spawnPoint: SpawnPoint): void;

    /**
     * Sets the breathing time for the player.
     * @param player - The player.
     * @param factor - The factor.
     */
    export function SetPlayerBreathTime(player: Player, factor: number): void;

    /**
     * Sets damage taken factor on player (Will be rounded to the nearest 5%). The value will be clamped between 0 - 200%.
     * @param player - The player.
     * @param amount - The amount.
     */
    export function SetPlayerIncomingDamageFactor(player: Player, amount: number): void;

    /**
     * Teleports a target to a provided valid position facing a specified angle (in radians).
     * @param player - The player to teleport.
     * @param destination - The destination vector.
     * @param orientation - The orientation angle in radians.
     */
    export function Teleport(player: Player, destination: Vector, orientation: number): void;

    /**
     * Teleports a target to a provided valid position facing a specified angle (in radians).
     * @param vehicle - The vehicle.
     * @param destination - The destination.
     * @param orientation - The orientation.
     */
    export function Teleport(vehicle: Vehicle, destination: Vector, orientation: number): void;

    /**
     * Enables or disables all keyboard and mouse inputs - such as movement, firing, and turning - for a target player.
     * @param player - The player.
     * @param restrictInput - The restrict input.
     */
    export function EnableAllInputRestrictions(player: Player, restrictInput: boolean): void;

    /**
     * Enables or disables a specified Input on a target player.
     * Note: This function currently does not seem to work. Either it can only toggle certain inputs, or it only works for the last input restricted/allowed.
     * @param player - The player to enable or disable the input for.
     * @param inputRestriction - The input to enable or disable.
     * @param restrictInput - Whether to restrict or allow the input.
     */
    export function EnableInputRestriction(
        player: Player,
        inputRestriction: RestrictedInputs,
        restrictInput: boolean
    ): void;

    /**
     * Adds an Attachment to a Weapon Package created through CreateWeaponPackage. Will replace existing Attachments of the same type
     * @param attachment - The attachment.
     * @param weaponPackage - The weapon package.
     */
    export function AddAttachmentToWeaponPackage(attachment: WeaponAttachments, weaponPackage: WeaponPackage): void;

    /**
     * Adds a Weapon or Gadget to a Soldier's loadout.
     * @param player - The player.
     * @param weapon - The weapon.
     */
    export function AddEquipment(player: Player, weapon: Weapons): void;

    /**
     * Adds a Weapon or Gadget to a Soldier's loadout.
     * @param player - The player.
     * @param gadget - The gadget.
     */
    export function AddEquipment(player: Player, gadget: Gadgets): void;

    /**
     * Adds a Weapon or Gadget to a Soldier's loadout.
     * @param player - The player.
     * @param weapon - The weapon.
     * @param weaponPackage - The weapon package.
     */
    export function AddEquipment(player: Player, weapon: Weapons, weaponPackage: WeaponPackage): void;

    /**
     * Adds a Weapon or Gadget to a Soldier's loadout.
     * @param player - The player.
     * @param arg1 - The arg1.
     * @param desiredInventorySlot - The desired inventory slot.
     */
    export function AddEquipment(player: Player, arg1: Weapons, desiredInventorySlot: InventorySlots): void;

    /**
     * Adds a Weapon or Gadget to a Soldier's loadout.
     * @param player - The player.
     * @param gadget - The gadget.
     * @param desiredInventorySlot - The desired inventory slot.
     */
    export function AddEquipment(player: Player, gadget: Gadgets, desiredInventorySlot: InventorySlots): void;

    /**
     * Adds a Weapon or Gadget to a Soldier's loadout.
     * @param player - The player.
     * @param weapon - The weapon.
     * @param weaponPackage - The weapon package.
     * @param desiredInventorySlots - The desired inventory slots.
     */
    export function AddEquipment(
        player: Player,
        weapon: Weapons,
        weaponPackage: WeaponPackage,
        desiredInventorySlots: InventorySlots
    ): void;

    /**
     * Adds a Weapon or Gadget to a Soldier's loadout.
     * @param player - The player.
     * @param armor - The armor.
     */
    export function AddEquipment(player: Player, armor: ArmorTypes): void;

    /**
     * Forces the target player to switch to the provided inventory slot.
     * @param player - The player.
     * @param inventorySlot - The inventory slot.
     */
    export function ForceSwitchInventory(player: Player, inventorySlot: InventorySlots): void;

    /**
     * Removes a Weapon or Gadget from a Soldier's loadout.
     * @param player - The player.
     * @param inventorySlot - The inventory slot.
     */
    export function RemoveEquipment(player: Player, inventorySlot: InventorySlots): void;

    /**
     * Removes a Weapon or Gadget from a Soldier's loadout.
     * @param arg0 - The arg0.
     * @param weapon - The weapon.
     */
    export function RemoveEquipment(arg0: Player, weapon: Weapons): void;

    /**
     * Removes a Weapon or Gadget from a Soldier's loadout.
     * @param arg0 - The arg0.
     * @param gadget - The gadget.
     */
    export function RemoveEquipment(arg0: Player, gadget: Gadgets): void;

    /**
     * Sets the target player loaded ammo for the provided inventory slot.
     * @param player - The player.
     * @param inventorySlots - The inventory slots.
     * @param ammo - The ammo.
     */
    export function SetInventoryAmmo(player: Player, inventorySlots: InventorySlots, ammo: number): void;

    /**
     * Sets the target player magazine ammo for the provided inventory slot.
     * @param player - The player.
     * @param inventorySlots - The inventory slots.
     * @param magAmmo - The mag ammo.
     */
    export function SetInventoryMagazineAmmo(player: Player, inventorySlots: InventorySlots, magAmmo: number): void;

    /**
     * Puts the target player into the mandown state (unless mandown is disabled).
     * @param player - The player.
     */
    export function ForceManDown(player: Player): void;

    /**
     * Instantly resupplies the target player using a provided `ResupplyType`.
     *
     * Resupplies the target player using a provided ResupplyType.
     * @param player - The player to resupply.
     * @param ressuplyType - The type of resupply to perform.
     */
    export function Resupply(player: Player, ressuplyType: ResupplyTypes): void;

    /**
     * Sets the max health of a target player from 1 to 500.  The value will be multiplied by the target's max health multiplier.
     * @param player - The player.
     * @param maxHealth - The max health.
     */
    export function SetPlayerMaxHealth(player: Player, maxHealth: number): void;

    /**
     * Sets a player's movement speed multiplier.
     * @param player - The player.
     * @param multiplier - The multiplier.
     */
    export function SetPlayerMovementSpeedMultiplier(player: Player, multiplier: number): void;

    /**
     * Sets the target player to skip the mandown state and go directly to the deploy screen when killed.
     * @param player - The player.
     * @param skipManDown - The skip man down.
     */
    export function SkipManDown(player: Player, skipManDown: boolean): void;

    /**
     * Move the Object provided, Euler rotation optional
     * @param object - The object.
     * @param positionDelta - The position delta.
     */
    export function MoveObject(
        object:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player,
        positionDelta: Vector
    ): void;

    /**
     * Move the Object provided, Euler rotation optional
     * @param object - The object.
     * @param positionDelta - The position delta.
     * @param rotationDelta - The rotation delta.
     */
    export function MoveObject(
        object:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player,
        positionDelta: Vector,
        rotationDelta: Vector
    ): void;

    /**
     * Moves the Object by the delta position and rotation over the time provided. Options to loop indefinitely and reverse
     * @param object - The object.
     * @param positionDelta - The position delta.
     * @param rotationDelta - The rotation delta.
     * @param timeInSeconds - The time in seconds.
     * @param shouldLoop - The should loop.
     * @param shouldReverse - The should reverse.
     */
    export function MoveObjectOverTime(
        object:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player,
        positionDelta: Vector,
        rotationDelta: Vector,
        timeInSeconds: number,
        shouldLoop: boolean,
        shouldReverse: boolean
    ): void;

    /**
     * Orbits the Object around the provided transform over time. Optional orbitAxis otherwise transform's up vector is used
     * @param object - The object.
     * @param orbitTransform - The orbit transform.
     * @param timeInSeconds - The time in seconds.
     * @param radius - The radius.
     * @param shouldLoop - The should loop.
     * @param shouldReverse - The should reverse.
     * @param clockwise - The clockwise.
     */
    export function OrbitObjectOverTime(
        object:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player,
        orbitTransform: Transform,
        timeInSeconds: number,
        radius: number,
        shouldLoop: boolean,
        shouldReverse: boolean,
        clockwise: boolean
    ): void;

    /**
     * Orbits the Object around the provided transform over time. Optional orbitAxis otherwise transform's up vector is used
     * @param object - The object.
     * @param orbitTransform - The orbit transform.
     * @param timeInSeconds - The time in seconds.
     * @param radius - The radius.
     * @param shouldLoop - The should loop.
     * @param shouldReverse - The should reverse.
     * @param clockwise - The clockwise.
     * @param orbitAxis - The orbit axis.
     */
    export function OrbitObjectOverTime(
        object:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player,
        orbitTransform: Transform,
        timeInSeconds: number,
        radius: number,
        shouldLoop: boolean,
        shouldReverse: boolean,
        clockwise: boolean,
        orbitAxis: Vector
    ): void;

    /**
     * Rotate the Object provided using Euler angles
     * @param arg0 - The arg0.
     * @param rotationDelta - The rotation delta.
     */
    export function RotateObject(
        arg0:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player,
        rotationDelta: Vector
    ): void;

    /**
     * Sets the transform of the Object provided
     * @param object - The object.
     * @param transform - The transform.
     */
    export function SetObjectTransform(
        object:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player,
        transform: Transform
    ): void;

    /**
     * Sets the transform of the Object provided over the time provided. Options to loop indefinitely and reverse
     * @param object - The object.
     * @param transform - The transform.
     * @param timeInSeconds - The time in seconds.
     * @param shouldLoop - The should loop.
     * @param shouldReverse - The should reverse.
     */
    export function SetObjectTransformOverTime(
        object:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player,
        transform: Transform,
        timeInSeconds: number,
        shouldLoop: boolean,
        shouldReverse: boolean
    ): void;

    /**
     * Stops the Over Time movement for the provided Object if one is active
     * @param object - The object.
     */
    export function StopActiveMovementForObject(
        object:
            | Bomb
            | EmplacementSpawner
            | FixedCamera
            | InteractPoint
            | LootSpawner
            | MCOM
            | SFX
            | SpatialObject
            | Spawner
            | VehicleSpawner
            | VL7Cloud
            | VO
            | WorldIcon
            | BlockingSphere
            | Player
    ): void;

    /**
     * Enables the HUD UI for all objectives (Capture Points and MCOMs)
     * @param enabled - The enabled.
     */
    export function SetAllObjectivesUIEnabled(enabled: boolean): void;

    /**
     * Sets the type of HUD ticker to use.
     * @param ticker - The ticker.
     */
    export function SetHUDTicker(ticker: GameModeTicker): void;

    /**
     * Enables the HUD UI for an objective (Capture Points and MCOMs)
     * @param objective - The objective.
     * @param enabled - The enabled.
     */
    export function SetObjectiveUIEnabled(objective: CapturePoint | HQ | Sector | MCOM, enabled: boolean): void;

    /**
     * Attaches a new UI Icon Widget to an object.
     * @param parentObject - The parent object.
     * @param image - The image.
     * @param verticalOffset - The vertical offset.
     * @param iconColour - The icon colour.
     * @param iconText - The icon text.
     * @param visibility - The visibility.
     */
    export function AddUIIcon(
        parentObject: mod.Object,
        image: WorldIconImages,
        verticalOffset: number,
        iconColour: Vector,
        iconText: Message,
        visibility: Player | Team
    ): void;

    /**
     * Attaches a new UI Icon Widget to an object.
     * @param parentObject - The parent object.
     * @param image - The image.
     * @param verticalOffset - The vertical offset.
     * @param iconColour - The icon colour.
     * @param iconText - The icon text.
     */
    export function AddUIIcon(
        parentObject: mod.Object,
        image: WorldIconImages,
        verticalOffset: number,
        iconColour: Vector,
        iconText: Message
    ): void;

    /**
     * Enables or disables showing the image of a world icon.
     * @param worldIcon - The world icon.
     * @param enableImage - The enable image.
     */
    export function EnableWorldIconImage(worldIcon: WorldIcon, enableImage: boolean): void;

    /**
     * Enables or disables showing the text appearing above a world icon.
     * @param worldIcon - The world icon.
     * @param enableText - The enable text.
     */
    export function EnableWorldIconText(worldIcon: WorldIcon, enableText: boolean): void;

    /**
     * Removes a UI Icon Widget from an object.
     * @param objectWithIcon - The object with icon.
     */
    export function RemoveUIIcon(objectWithIcon: mod.Object): void;

    /**
     * Removes a UI Icon Widget from an object.
     * @param objectWithIcon - The object with icon.
     * @param visibility - The visibility.
     */
    export function RemoveUIIcon(objectWithIcon: mod.Object, visibility: Player | Team): void;

    /**
     * Sends a GameEventNotificationData to everyone, a Team, or a Player
     * @param gameEventNotificationData - The game event notification data.
     */
    export function SendGameEventNotification(gameEventNotificationData: GameEventNotificationData): void;

    /**
     * Sends a GameEventNotificationData to everyone, a Team, or a Player
     * @param gameEventNotificationData - The game event notification data.
     * @param receiver - The receiver.
     */
    export function SendGameEventNotification(
        gameEventNotificationData: GameEventNotificationData,
        receiver: Player | Team
    ): void;

    /**
     * Sets the color type for a GameEventNotificationData
     * @param gameEventNotificationData - The game event notification data.
     * @param color - The color.
     */
    export function SetColorForGameEventNotificationData(
        gameEventNotificationData: GameEventNotificationData,
        color: GameEventNotificationColors
    ): void;

    /**
     * Sets the icon for a GameEventNotificationData
     * @param gameEventNotificationData - The game event notification data.
     * @param icon - The icon.
     */
    export function SetIconForGameEventNotificationData(
        gameEventNotificationData: GameEventNotificationData,
        icon: WorldIconImages
    ): void;

    /**
     * Sets the message and optional sub-message for a GameEventNotificationData
     * @param gameEventNotificationData - The game event notification data.
     * @param message - The message.
     */
    export function SetMessageForGameEventNotificationData(
        gameEventNotificationData: GameEventNotificationData,
        message: Message
    ): void;

    /**
     * Sets the message and optional sub-message for a GameEventNotificationData
     * @param gameEventNotificationData - The game event notification data.
     * @param message - The message.
     * @param submessage - The submessage.
     */
    export function SetMessageForGameEventNotificationData(
        gameEventNotificationData: GameEventNotificationData,
        message: Message,
        submessage: Message
    ): void;

    /**
     * Sets the Objective for a GameEventNotificationData
     * @param gameEventNotificationData - The game event notification data.
     * @param objective - The objective.
     */
    export function SetObjectiveForGameEventNotificationData(
        gameEventNotificationData: GameEventNotificationData,
        objective: CapturePoint | MCOM
    ): void;

    /**
     * Sets the size for a GameEventNotificationData
     * @param gameEventNotificationData - The game event notification data.
     * @param size - The size.
     */
    export function SetSizeForGameEventNotificationData(
        gameEventNotificationData: GameEventNotificationData,
        size: GameEventNotificationSizes
    ): void;

    /**
     * Sets the style for a GameEventNotificationData
     * @param gameEventNotificationData - The game event notification data.
     * @param style - The style.
     */
    export function SetStyleForGameEventNotificationData(
        gameEventNotificationData: GameEventNotificationData,
        style: GameEventNotificationStyles
    ): void;

    /**
     * Changes the color of a world icon.
     * @param worldIcon - The world icon.
     * @param newColor - The new color.
     */
    export function SetWorldIconColor(worldIcon: WorldIcon, newColor: Vector): void;

    /**
     * Changes the image of a world icon.
     * @param worldIcon - The world icon.
     * @param newImage - The new image.
     */
    export function SetWorldIconImage(worldIcon: WorldIcon, newImage: WorldIconImages): void;

    /**
     * Restricts a world icon to be visible only to a specific Player or Team.
     * @param worldIcon - The world icon.
     * @param newTeamOwner - The new team owner.
     */
    export function SetWorldIconOwner(worldIcon: WorldIcon, newTeamOwner: Team): void;

    /**
     * Restricts a world icon to be visible only to a specific Player or Team.
     * @param worldIcon - The world icon.
     * @param newPlayerOwner - The new player owner.
     */
    export function SetWorldIconOwner(worldIcon: WorldIcon, newPlayerOwner: Player): void;

    /**
     * Deprecated. Please use SetObjectTransform instead.. Changes the location of a world icon.
     * @param worldIcon - The world icon.
     * @param newPosition - The new position.
     * @deprecated The method should not be used
     */
    export function SetWorldIconPosition(worldIcon: WorldIcon, newPosition: Vector): void;

    /**
     * Changes the text appearing above a world icon.
     * @param worldIcon - The world icon.
     * @param newText - The new text.
     */
    export function SetWorldIconText(worldIcon: WorldIcon, newText: Message): void;

    /**
     * Clears all custom notification slots for the given player.
     * @param target - The target.
     */
    export function ClearAllCustomNotificationMessages(target: Player): void;

    /**
     * Clears the custom notification slot associated with the given slots for the specified team or player.
     * @param slot - The slot.
     */
    export function ClearCustomNotificationMessage(slot: CustomNotificationSlots): void;

    /**
     * Clears the custom notification slot associated with the given slots for the specified team or player.
     * @param slot - The slot.
     * @param target - The target.
     */
    export function ClearCustomNotificationMessage(slot: CustomNotificationSlots, target: Player): void;

    /**
     * Clears the custom notification slot associated with the given slots for the specified team or player.
     * @param slot - The slot.
     * @param target - The target.
     */
    export function ClearCustomNotificationMessage(slot: CustomNotificationSlots, target: Team): void;

    /**
     * Display a custom notification in one of the slots for the specified team or player.
     * @param msg - The msg.
     * @param slot - The slot.
     * @param duration - The duration.
     */
    export function DisplayCustomNotificationMessage(
        msg: Message,
        slot: CustomNotificationSlots,
        duration: number
    ): void;

    /**
     * Display a custom notification in one of the slots for the specified team or player.
     * @param msg - The msg.
     * @param slot - The slot.
     * @param duration - The duration.
     * @param target - The target.
     */
    export function DisplayCustomNotificationMessage(
        msg: Message,
        slot: CustomNotificationSlots,
        duration: number,
        target: Player
    ): void;

    /**
     * Display a custom notification in one of the slots for the specified team or player.
     * @param msg - The msg.
     * @param slot - The slot.
     * @param duration - The duration.
     * @param target - The target.
     */
    export function DisplayCustomNotificationMessage(
        msg: Message,
        slot: CustomNotificationSlots,
        duration: number,
        target: Team
    ): void;

    /**
     * Displays a message on the world log above the minimap for 6 seconds. If no target is provided, it will display the message to everyone.
     * @param message - The message.
     */
    export function DisplayHighlightedWorldLogMessage(message: Message): void;

    /**
     * Displays a message on the world log above the minimap for 6 seconds. If no target is provided, it will display the message to everyone.
     * @param message - The message.
     * @param player - The player.
     */
    export function DisplayHighlightedWorldLogMessage(message: Message, player: Player): void;

    /**
     * Displays a message on the world log above the minimap for 6 seconds. If no target is provided, it will display the message to everyone.
     * @param message - The message.
     * @param team - The team.
     */
    export function DisplayHighlightedWorldLogMessage(message: Message, team: Team): void;

    /**
     * Displays a notification-type Message on the top-right of the screen for 6 seconds, for all players.
     *
     * Displays a notification-type Message on the top-right of the screen for 6 seconds.
     * @param message - The message to display.
     */
    export function DisplayNotificationMessage(message: Message): void;

    /**
     * Displays a notification-type Message on the top-right of the screen for 6 seconds, for a specific player.
     *
     * Displays a notification-type Message on the top-right of the screen for 6 seconds.
     * @param message - The message to display.
     * @param player - The player to display the message to.
     */
    export function DisplayNotificationMessage(message: Message, player: Player): void;

    /**
     * Displays a notification-type Message on the top-right of the screen for 6 seconds, for a specific team.
     *
     * Displays a notification-type Message on the top-right of the screen for 6 seconds.
     * @param message - The message to display.
     * @param team - The team to display the message to.
     */
    export function DisplayNotificationMessage(message: Message, team: Team): void;

    /**
     * Displays a provided message as an error in the Admin menu.
     * @param message - The message.
     */
    export function SendErrorReport(message: Message): void;

    /**
     * Sets the name displayed at the top of score of each column. Only works for custom scoreboards.
     * @param column1Name - The column1 name.
     * @param column2Name - The column2 name.
     * @param column3Name - The column3 name.
     * @param column4Name - The column4 name.
     * @param column5Name - The column5 name.
     */
    export function SetScoreboardColumnNames(
        column1Name: Message,
        column2Name: Message,
        column3Name: Message,
        column4Name: Message,
        column5Name: Message
    ): void;

    /**
     * Sets the name displayed at the top of score of each column. Only works for custom scoreboards.
     * @param column1Name - The column1 name.
     * @param column2Name - The column2 name.
     * @param column3Name - The column3 name.
     * @param column4Name - The column4 name.
     */
    export function SetScoreboardColumnNames(
        column1Name: Message,
        column2Name: Message,
        column3Name: Message,
        column4Name: Message
    ): void;

    /**
     * Sets the name displayed at the top of score of each column. Only works for custom scoreboards.
     * @param column1Name - The column1 name.
     * @param column2Name - The column2 name.
     * @param column3Name - The column3 name.
     */
    export function SetScoreboardColumnNames(column1Name: Message, column2Name: Message, column3Name: Message): void;

    /**
     * Sets the name displayed at the top of score of each column. Only works for custom scoreboards.
     * @param column1Name - The column1 name.
     * @param column2Name - The column2 name.
     */
    export function SetScoreboardColumnNames(column1Name: Message, column2Name: Message): void;

    /**
     * Sets the name displayed at the top of score of each column. Only works for custom scoreboards.
     * @param column1Name - The column1 name.
     */
    export function SetScoreboardColumnNames(column1Name: Message): void;

    /**
     * Sets the relative width of each column. Only works for custom scoreboards.
     * @param column1Width - The column1 width.
     * @param column2Width - The column2 width.
     * @param column3Width - The column3 width.
     * @param column4Width - The column4 width.
     * @param column5Width - The column5 width.
     */
    export function SetScoreboardColumnWidths(
        column1Width: number,
        column2Width: number,
        column3Width: number,
        column4Width: number,
        column5Width: number
    ): void;

    /**
     * Sets the relative width of each column. Only works for custom scoreboards.
     * @param column1Width - The column1 width.
     * @param column2Width - The column2 width.
     * @param column3Width - The column3 width.
     * @param column4Width - The column4 width.
     */
    export function SetScoreboardColumnWidths(
        column1Width: number,
        column2Width: number,
        column3Width: number,
        column4Width: number
    ): void;

    /**
     * Sets the relative width of each column. Only works for custom scoreboards.
     * @param column1Width - The column1 width.
     * @param column2Width - The column2 width.
     * @param column3Width - The column3 width.
     */
    export function SetScoreboardColumnWidths(column1Width: number, column2Width: number, column3Width: number): void;

    /**
     * Sets the relative width of each column. Only works for custom scoreboards.
     * @param column1Width - The column1 width.
     * @param column2Width - The column2 width.
     */
    export function SetScoreboardColumnWidths(column1Width: number, column2Width: number): void;

    /**
     * Sets the relative width of each column. Only works for custom scoreboards.
     * @param column1Width - The column1 width.
     */
    export function SetScoreboardColumnWidths(column1Width: number): void;

    /**
     * Sets the name that appears in the top-left corner of the scoreboard
     * @param team1Name - The team1 name.
     * @param team2Name - The team2 name.
     */
    export function SetScoreboardHeader(team1Name: Message, team2Name: Message): void;

    /**
     * Sets the name that appears in the top-left corner of the scoreboard
     * @param headerName - The header name.
     */
    export function SetScoreboardHeader(headerName: Message): void;

    /**
     * Sets the score in up to five distinct scores for the player. Only works for custom scoreboards.
     * @param player - The player.
     * @param column1Value - The column1 value.
     * @param column2Value - The column2 value.
     * @param column3Value - The column3 value.
     * @param column4Value - The column4 value.
     * @param column5Value - The column5 value.
     */
    export function SetScoreboardPlayerValues(
        player: Player,
        column1Value: number,
        column2Value: number,
        column3Value: number,
        column4Value: number,
        column5Value: number
    ): void;

    /**
     * Sets the score in up to five distinct scores for the player. Only works for custom scoreboards.
     * @param player - The player.
     * @param column1Value - The column1 value.
     * @param column2Value - The column2 value.
     * @param column3Value - The column3 value.
     * @param column4Value - The column4 value.
     */
    export function SetScoreboardPlayerValues(
        player: Player,
        column1Value: number,
        column2Value: number,
        column3Value: number,
        column4Value: number
    ): void;

    /**
     * Sets the score in up to five distinct scores for the player. Only works for custom scoreboards.
     * @param player - The player.
     * @param column1Value - The column1 value.
     * @param column2Value - The column2 value.
     * @param column3Value - The column3 value.
     */
    export function SetScoreboardPlayerValues(
        player: Player,
        column1Value: number,
        column2Value: number,
        column3Value: number
    ): void;

    /**
     * Sets the score in up to five distinct scores for the player. Only works for custom scoreboards.
     * @param player - The player.
     * @param column1Value - The column1 value.
     * @param column2Value - The column2 value.
     */
    export function SetScoreboardPlayerValues(player: Player, column1Value: number, column2Value: number): void;

    /**
     * Sets the score in up to five distinct scores for the player. Only works for custom scoreboards.
     * @param player - The player.
     * @param column1Value - The column1 value.
     */
    export function SetScoreboardPlayerValues(player: Player, column1Value: number): void;

    /**
     * Sets which column the scoreboard is sorted on. Only works for custom scoreboards.
     * @param sortingColumn - The sorting column.
     * @param reverseSorting - The reverse sorting.
     */
    export function SetScoreboardSorting(sortingColumn: number, reverseSorting: boolean): void;

    /**
     * Sets which column the scoreboard is sorted on. Only works for custom scoreboards.
     * @param sortingColumn - The sorting column.
     */
    export function SetScoreboardSorting(sortingColumn: number): void;

    /**
     * Allows you to change the type of Scoreboard you want.
     * @param scoreboardType - The scoreboard type.
     */
    export function SetScoreboardType(scoreboardType: ScoreboardType): void;

    /**
     * Creates a UI Button Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     */
    export function AddUIButton(name: string, position: Vector, size: Vector, anchor: UIAnchor): void;

    /**
     * Creates a UI Button Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param receiver - The receiver.
     */
    export function AddUIButton(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        receiver: Player | Team
    ): void;

    /**
     * Creates a UI Button Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param buttonEnabled - The button enabled.
     * @param baseColor - The base color.
     * @param baseAlpha - The base alpha.
     * @param disabledColor - The disabled color.
     * @param disabledAlpha - The disabled alpha.
     * @param pressedColor - The pressed color.
     * @param pressedAlpha - The pressed alpha.
     * @param hoverColor - The hover color.
     * @param hoverAlpha - The hover alpha.
     * @param focusedColor - The focused color.
     * @param focusedAlpha - The focused alpha.
     */
    export function AddUIButton(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        buttonEnabled: boolean,
        baseColor: Vector,
        baseAlpha: number,
        disabledColor: Vector,
        disabledAlpha: number,
        pressedColor: Vector,
        pressedAlpha: number,
        hoverColor: Vector,
        hoverAlpha: number,
        focusedColor: Vector,
        focusedAlpha: number
    ): void;

    /**
     * Creates a UI Button Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param buttonEnabled - The button enabled.
     * @param baseColor - The base color.
     * @param baseAlpha - The base alpha.
     * @param disabledColor - The disabled color.
     * @param disabledAlpha - The disabled alpha.
     * @param pressedColor - The pressed color.
     * @param pressedAlpha - The pressed alpha.
     * @param hoverColor - The hover color.
     * @param hoverAlpha - The hover alpha.
     * @param focusedColor - The focused color.
     * @param focusedAlpha - The focused alpha.
     * @param receiver - The receiver.
     */
    export function AddUIButton(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        buttonEnabled: boolean,
        baseColor: Vector,
        baseAlpha: number,
        disabledColor: Vector,
        disabledAlpha: number,
        pressedColor: Vector,
        pressedAlpha: number,
        hoverColor: Vector,
        hoverAlpha: number,
        focusedColor: Vector,
        focusedAlpha: number,
        receiver: Player | Team
    ): void;

    /**
     * Creates a UI Button Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param buttonEnabled - The button enabled.
     * @param baseColor - The base color.
     * @param baseAlpha - The base alpha.
     * @param disabledColor - The disabled color.
     * @param disabledAlpha - The disabled alpha.
     * @param pressedColor - The pressed color.
     * @param pressedAlpha - The pressed alpha.
     * @param hoverColor - The hover color.
     * @param hoverAlpha - The hover alpha.
     * @param focusedColor - The focused color.
     * @param focusedAlpha - The focused alpha.
     * @param depth - The depth.
     */
    export function AddUIButton(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        buttonEnabled: boolean,
        baseColor: Vector,
        baseAlpha: number,
        disabledColor: Vector,
        disabledAlpha: number,
        pressedColor: Vector,
        pressedAlpha: number,
        hoverColor: Vector,
        hoverAlpha: number,
        focusedColor: Vector,
        focusedAlpha: number,
        depth: UIDepth
    ): void;

    /**
     * Creates a UI Button Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param buttonEnabled - The button enabled.
     * @param baseColor - The base color.
     * @param baseAlpha - The base alpha.
     * @param disabledColor - The disabled color.
     * @param disabledAlpha - The disabled alpha.
     * @param pressedColor - The pressed color.
     * @param pressedAlpha - The pressed alpha.
     * @param hoverColor - The hover color.
     * @param hoverAlpha - The hover alpha.
     * @param focusedColor - The focused color.
     * @param focusedAlpha - The focused alpha.
     * @param depth - The depth.
     * @param receiver - The receiver.
     */
    export function AddUIButton(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        buttonEnabled: boolean,
        baseColor: Vector,
        baseAlpha: number,
        disabledColor: Vector,
        disabledAlpha: number,
        pressedColor: Vector,
        pressedAlpha: number,
        hoverColor: Vector,
        hoverAlpha: number,
        focusedColor: Vector,
        focusedAlpha: number,
        depth: UIDepth,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Container Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     */
    export function AddUIContainer(name: string, position: Vector, size: Vector, anchor: UIAnchor): void;

    /**
     * Creates a new UI Container Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param receiver - The receiver.
     */
    export function AddUIContainer(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Container Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     */
    export function AddUIContainer(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill
    ): void;

    /**
     * Creates a new UI Container Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param receiver - The receiver.
     */
    export function AddUIContainer(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Container Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param depth - The depth.
     */
    export function AddUIContainer(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        depth: UIDepth
    ): void;

    /**
     * Creates a new UI Container Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param depth - The depth.
     * @param receiver - The receiver.
     */
    export function AddUIContainer(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        depth: UIDepth,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Image Widget based on a Gadget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param gadget - The gadget.
     * @param parent - The parent.
     */
    export function AddUIGadgetImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        gadget: Gadgets,
        parent: UIWidget
    ): void;

    /**
     * Creates a new UI Image Widget based on a Gadget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param gadget - The gadget.
     * @param parent - The parent.
     * @param visibility - The visibility.
     */
    export function AddUIGadgetImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        gadget: Gadgets,
        parent: UIWidget,
        visibility: Player | Team
    ): void;

    /**
     * Creates a new UI Image Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param imageType - The image type.
     */
    export function AddUIImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        imageType: UIImageType
    ): void;

    /**
     * Creates a new UI Image Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param imageType - The image type.
     * @param receiver - The receiver.
     */
    export function AddUIImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        imageType: UIImageType,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Image Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param imageType - The image type.
     * @param imageColor - The image color.
     * @param imageAlpha - The image alpha.
     */
    export function AddUIImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        imageType: UIImageType,
        imageColor: Vector,
        imageAlpha: number
    ): void;

    /**
     * Creates a new UI Image Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param imageType - The image type.
     * @param imageColor - The image color.
     * @param imageAlpha - The image alpha.
     * @param receiver - The receiver.
     */
    export function AddUIImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        imageType: UIImageType,
        imageColor: Vector,
        imageAlpha: number,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Image Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param imageType - The image type.
     * @param imageColor - The image color.
     * @param imageAlpha - The image alpha.
     * @param depth - The depth.
     */
    export function AddUIImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        imageType: UIImageType,
        imageColor: Vector,
        imageAlpha: number,
        depth: UIDepth
    ): void;

    /**
     * Creates a new UI Image Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param imageType - The image type.
     * @param imageColor - The image color.
     * @param imageAlpha - The image alpha.
     * @param depth - The depth.
     * @param receiver - The receiver.
     */
    export function AddUIImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        imageType: UIImageType,
        imageColor: Vector,
        imageAlpha: number,
        depth: UIDepth,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Text Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param message - The message.
     */
    export function AddUIText(name: string, position: Vector, size: Vector, anchor: UIAnchor, message: Message): void;

    /**
     * Creates a new UI Text Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param message - The message.
     * @param receiver - The receiver.
     */
    export function AddUIText(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        message: Message,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Text Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param message - The message.
     * @param textSize - The text size.
     * @param textColor - The text color.
     * @param textAlpha - The text alpha.
     * @param textAnchor - The text anchor.
     */
    export function AddUIText(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        message: Message,
        textSize: number,
        textColor: Vector,
        textAlpha: number,
        textAnchor: UIAnchor
    ): void;

    /**
     * Creates a new UI Text Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param message - The message.
     * @param textSize - The text size.
     * @param textColor - The text color.
     * @param textAlpha - The text alpha.
     * @param textAnchor - The text anchor.
     * @param receiver - The receiver.
     */
    export function AddUIText(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        message: Message,
        textSize: number,
        textColor: Vector,
        textAlpha: number,
        textAnchor: UIAnchor,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Text Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param message - The message.
     * @param textSize - The text size.
     * @param textColor - The text color.
     * @param textAlpha - The text alpha.
     * @param textAnchor - The text anchor.
     * @param depth - The depth.
     */
    export function AddUIText(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        message: Message,
        textSize: number,
        textColor: Vector,
        textAlpha: number,
        textAnchor: UIAnchor,
        depth: UIDepth
    ): void;

    /**
     * Creates a new UI Text Widget.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param parent - The parent.
     * @param visible - The visible.
     * @param padding - The padding.
     * @param bgColor - The bg color.
     * @param bgAlpha - The bg alpha.
     * @param bgFill - The bg fill.
     * @param message - The message.
     * @param textSize - The text size.
     * @param textColor - The text color.
     * @param textAlpha - The text alpha.
     * @param textAnchor - The text anchor.
     * @param depth - The depth.
     * @param receiver - The receiver.
     */
    export function AddUIText(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        parent: UIWidget,
        visible: boolean,
        padding: number,
        bgColor: Vector,
        bgAlpha: number,
        bgFill: UIBgFill,
        message: Message,
        textSize: number,
        textColor: Vector,
        textAlpha: number,
        textAnchor: UIAnchor,
        depth: UIDepth,
        receiver: Player | Team
    ): void;

    /**
     * Creates a new UI Image Widget based on a Weapon and loadout.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param weapon - The weapon.
     * @param parent - The parent.
     */
    export function AddUIWeaponImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        weapon: Weapons,
        parent: UIWidget
    ): void;

    /**
     * Creates a new UI Image Widget based on a Weapon and loadout.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param weapon - The weapon.
     * @param parent - The parent.
     * @param weaponPackage - The weapon package.
     */
    export function AddUIWeaponImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        weapon: Weapons,
        parent: UIWidget,
        weaponPackage: WeaponPackage
    ): void;

    /**
     * Creates a new UI Image Widget based on a Weapon and loadout.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param weapon - The weapon.
     * @param parent - The parent.
     * @param visibility - The visibility.
     */
    export function AddUIWeaponImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        weapon: Weapons,
        parent: UIWidget,
        visibility: Player | Team
    ): void;

    /**
     * Creates a new UI Image Widget based on a Weapon and loadout.
     * @param name - The name.
     * @param position - The position.
     * @param size - The size.
     * @param anchor - The anchor.
     * @param weapon - The weapon.
     * @param parent - The parent.
     * @param weaponPackage - The weapon package.
     * @param visibility - The visibility.
     */
    export function AddUIWeaponImage(
        name: string,
        position: Vector,
        size: Vector,
        anchor: UIAnchor,
        weapon: Weapons,
        parent: UIWidget,
        weaponPackage: WeaponPackage,
        visibility: Player | Team
    ): void;

    /**
     * Deletes all UI Widgets.
     */
    export function DeleteAllUIWidgets(): void;

    /**
     * Deletes a particular UI Widget.
     * @param widget - The widget.
     */
    export function DeleteUIWidget(widget: UIWidget): void;

    /**
     * Determines if UI Button Widgets can send events.
     * @param widget - The widget.
     * @param buttonEvent - The button event.
     * @param enabled - The enabled.
     */
    export function EnableUIButtonEvent(widget: UIWidget, buttonEvent: UIButtonEvent, enabled: boolean): void;

    /**
     * Determines if UI Buttons can be interacted with.
     * @param enabled - The enabled.
     */
    export function EnableUIInputMode(enabled: boolean): void;

    /**
     * Determines if UI Buttons can be interacted with.
     * @param enabled - The enabled.
     * @param receiver - The receiver.
     */
    export function EnableUIInputMode(enabled: boolean, receiver: Player | Team): void;

    /**
     * Changes the base alpha (transparency) of an UI Button Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonAlphaBase(widget: UIWidget, value: number): void;

    /**
     * Changes the alpha (transparency) of an UI Button Widget when it is disabled.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonAlphaDisabled(widget: UIWidget, value: number): void;

    /**
     * Changes the alpha (transparency) of an UI Button Widget when it is focused.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonAlphaFocused(widget: UIWidget, value: number): void;

    /**
     * Changes the alpha (transparency) of an UI Button Widget when it is hovered.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonAlphaHover(widget: UIWidget, value: number): void;

    /**
     * Changes the alpha (transparency) of an UI Button Widget when it is pressed.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonAlphaPressed(widget: UIWidget, value: number): void;

    /**
     * Changes the base color of an UI Button Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonColorBase(widget: UIWidget, value: Vector): void;

    /**
     * Changes the color of an UI Button Widget when it is disabled.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonColorDisabled(widget: UIWidget, value: Vector): void;

    /**
     * Changes the color of an UI Button Widget when it is focused.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonColorFocused(widget: UIWidget, value: Vector): void;

    /**
     * Changes the color of an UI Button Widget when it is hovered.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonColorHover(widget: UIWidget, value: Vector): void;

    /**
     * Changes the color of an UI Button Widget when it is pressed.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIButtonColorPressed(widget: UIWidget, value: Vector): void;

    /**
     * Determines if a specific UI Button Widget is enabled.
     * @param widget - The widget.
     * @param enabled - The enabled.
     */
    export function SetUIButtonEnabled(widget: UIWidget, enabled: boolean): void;

    /**
     * Changes the alpha (transparency) of the image of an UI Image Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIImageAlpha(widget: UIWidget, value: number): void;

    /**
     * Changes the color of the image of an UI Image Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIImageColor(widget: UIWidget, value: Vector): void;

    /**
     * Changes the image of an UI Image Widget.
     * @param widget - The widget.
     * @param imageType - The image type.
     */
    export function SetUIImageType(widget: UIWidget, imageType: UIImageType): void;

    /**
     * Changes the alpha (transparency) of the text of an UI Text Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUITextAlpha(widget: UIWidget, value: number): void;

    /**
     * Changes the anchor of the text in an UI Text Widget.
     * @param widget - The widget.
     * @param anchor - The anchor.
     */
    export function SetUITextAnchor(widget: UIWidget, anchor: UIAnchor): void;

    /**
     * Changes the font color of an UI Text Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUITextColor(widget: UIWidget, value: Vector): void;

    /**
     * Changes the message displayed by an UI Text Widget.
     * @param widget - The widget.
     * @param message - The message.
     */
    export function SetUITextLabel(widget: UIWidget, message: Message): void;

    /**
     * Changes the font size of an UI Text Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUITextSize(widget: UIWidget, value: number): void;

    /**
     * Changes the anchor of an UI Widget.
     * @param widget - The widget.
     * @param anchor - The anchor.
     */
    export function SetUIWidgetAnchor(widget: UIWidget, anchor: UIAnchor): void;

    /**
     * Changes the alpha (transparency) of an UI Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIWidgetBgAlpha(widget: UIWidget, value: number): void;

    /**
     * Changes the background color of an UI Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIWidgetBgColor(widget: UIWidget, value: Vector): void;

    /**
     * Changes the way the UI Widget's background is rendered.
     * @param widget - The widget.
     * @param bgFill - The bg fill.
     */
    export function SetUIWidgetBgFill(widget: UIWidget, bgFill: UIBgFill): void;

    /**
     * Changes the draw order of an UI Widget.
     * @param widget - The widget.
     * @param depth - The depth.
     */
    export function SetUIWidgetDepth(widget: UIWidget, depth: UIDepth): void;

    /**
     * Changes the name of an UI Widget.
     * @param widget - The widget.
     * @param name - The name.
     */
    export function SetUIWidgetName(widget: UIWidget, name: string): void;

    /**
     * Changes the padding of an UI Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIWidgetPadding(widget: UIWidget, value: number): void;

    /**
     * Changes the parent of an UI Widget.
     * @param widget - The widget.
     * @param parent - The parent.
     */
    export function SetUIWidgetParent(widget: UIWidget, parent: UIWidget): void;

    /**
     * Changes the position of an UI Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIWidgetPosition(widget: UIWidget, value: Vector): void;

    /**
     * Changes the size of an UI Widget.
     * @param widget - The widget.
     * @param value - The value.
     */
    export function SetUIWidgetSize(widget: UIWidget, value: Vector): void;

    /**
     * Determines if an UI Widget is visible or not.
     * @param widget - The widget.
     * @param visible - The visible.
     */
    export function SetUIWidgetVisible(widget: UIWidget, visible: boolean): void;

    /**
     * Cause a vehicle spawner to spawn one vehicle of the type it is currently set to.
     * @param vehicleSpawner - The vehicle spawner.
     */
    export function ForceVehicleSpawnerSpawn(vehicleSpawner: VehicleSpawner): void;

    /**
     * Sets whether all vehicles are allowed in the Surrounding Area
     * @param allowed - The allowed.
     */
    export function SetAllVehiclesAllowedInSurroundingArea(allowed: boolean): void;

    /**
     * Sets a multiplier on the normal map value of how high vehicles can go before their engines stop applying an upwards force.
     * @param heightScale - The height scale.
     */
    export function SetMaxVehicleHeightLimitScale(heightScale: number): void;

    /**
     * Sets whether a vehicle is allowed in the Surrounding Area
     * @param vehicle - The vehicle.
     * @param allowed - The allowed.
     */
    export function SetVehicleAllowedInSurroundingArea(vehicle: VehicleList, allowed: boolean): void;

    /**
     * Sets whether a vehicle category is allowed in the Surrounding Area
     * @param vehicleCategory - The vehicle category.
     * @param allowed - The allowed.
     */
    export function SetVehicleCategoryAllowedInSurroundingArea(
        vehicleCategory: VehicleCategories,
        allowed: boolean
    ): void;

    /**
     * Enables or disables the feature to destroy vehicles left outside of the combat area.
     * @param vehicleSpawner - The vehicle spawner.
     * @param enabled - The enabled.
     */
    export function SetVehicleSpawnerAbandonVehiclesOutOfCombatArea(
        vehicleSpawner: VehicleSpawner,
        enabled: boolean
    ): void;

    /**
     * Enables or disables the feature to destroy abandoned vehicles.
     * @param vehicleSpawner - The vehicle spawner.
     * @param enabled - The enabled.
     */
    export function SetVehicleSpawnerApplyDamageToAbandonVehicle(
        vehicleSpawner: VehicleSpawner,
        enabled: boolean
    ): void;

    /**
     * Enables or Disables automatic vehicle respawning from the vehicle spawner.
     * @param vehicleSpawner - The vehicle spawner.
     * @param enabled - The enabled.
     */
    export function SetVehicleSpawnerAutoSpawn(vehicleSpawner: VehicleSpawner, enabled: boolean): void;

    /**
     * Sets the distance from the nearest player for a vehicle to consider itself abandoned.
     * @param vehicleSpawner - The vehicle spawner.
     * @param keepAliveAbandonedRadius - The keep alive abandoned radius.
     */
    export function SetVehicleSpawnerKeepAliveAbandonRadius(
        vehicleSpawner: VehicleSpawner,
        keepAliveAbandonedRadius: number
    ): void;

    /**
     * Sets the distance its vehicle spawner for a vehicle to consider itself abandoned.
     * @param vehicleSpawner - The vehicle spawner.
     * @param keepAliveSpawnerRadius - The keep alive spawner radius.
     */
    export function SetVehicleSpawnerKeepAliveSpawnerRadius(
        vehicleSpawner: VehicleSpawner,
        keepAliveSpawnerRadius: number
    ): void;

    /**
     * Sets the delay after destruction before a vehicle automatically respawn, if the feature is activated.
     * @param vehicleSpawner - The vehicle spawner.
     * @param respawnTime - The respawn time.
     */
    export function SetVehicleSpawnerRespawnTime(vehicleSpawner: VehicleSpawner, respawnTime: number): void;

    /**
     * Sets the time left idle before a vehicle is considered abandoned.
     * @param vehicleSpawner - The vehicle spawner.
     * @param timeUntilAbandon - The time until abandon.
     */
    export function SetVehicleSpawnerTimeUntilAbandon(vehicleSpawner: VehicleSpawner, timeUntilAbandon: number): void;

    /**
     * Sets the type of vehicle that will spawn from the vehicle spawner.
     * @param vehicleSpawner - The vehicle spawner.
     * @param vehicleType - The vehicle type.
     */
    export function SetVehicleSpawnerVehicleType(vehicleSpawner: VehicleSpawner, vehicleType: VehicleList): void;

    /**
     * Multiplies the maximum health of target vehicle by the provided number greater than 0 and less than or equal to 4.
     * @param vehicle - The vehicle.
     * @param maxHealthMultiplier - The max health multiplier.
     */
    export function SetVehicleMaxHealthMultiplier(vehicle: Vehicle, maxHealthMultiplier: number): void;

    /**
     * Forces the specified player to exit the target vehicle.
     * @param player - The player.
     * @param vehicle - The vehicle.
     */
    export function ForcePlayerExitVehicle(player: Player, vehicle: Vehicle): void;

    /**
     * Forces the specified player to exit the target vehicle.
     * @param vehicle - The vehicle.
     */
    export function ForcePlayerExitVehicle(vehicle: Vehicle): void;

    /**
     * Forces the specified player to exit the target vehicle.
     * @param player - The player.
     */
    export function ForcePlayerExitVehicle(player: Player): void;

    /**
     * Forces the specified player into the target vehicle at the provided seat number.  If the provided seat is -1, that player will be forced into the first available seat.
     * @param player - The player.
     * @param vehicle - The vehicle.
     * @param seatNumber - The seat number.
     */
    export function ForcePlayerToSeat(player: Player, vehicle: Vehicle, seatNumber: number): void;

    /**
     * ------------------------
     * Get argument of subroutine at given index.
     * @param subroutineArgIndex - The subroutine arg index.
     * @returns The value.
     */
    export function GetArgument(subroutineArgIndex: number): Any;

    /**
     * Returns the value of a variable.
     * @param variable - The variable.
     * @returns The value.
     */
    export function GetVariable(variable: Variable): Any;

    /**
     * Returns the variable specified by a number.
     * @param variableIndex - The variable index.
     * @returns The variable.
     */
    export function GlobalVariable(variableIndex: number): Variable;

    /**
     * Returns the variable specified by an object.
     * @param ownerObject - The owner object.
     * @param variableIndex - The variable index.
     * @returns The variable.
     */
    export function ObjectVariable(ownerObject: mod.Object, variableIndex: number): Variable;

    /**
     * Returns all objects of type WaypointPath.
     * @returns The array.
     */
    export function GetAllWaypointPaths(): Array;

    /**
     * Returns the WaypointPath corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The waypoint path.
     */
    export function GetWaypointPath(objId: number): WaypointPath;

    /**
     * Returns a copy of an array with the provided value appended to the end.  Note: It is not possible for an array to contain arrays. Attempting to append an array to an array will concatenate them instead.
     * @param array - The array.
     * @param value - The value.
     * @returns The array.
     */
    export function AppendToArray(array: Array, value: Any): Array;

    /**
     * Returns a copy of the specified array containing only values from a specified index range.
     * @param array - The array.
     * @param startIndex - The start index.
     * @param endIndex - The end index.
     * @returns The array.
     */
    export function ArraySlice(array: Array, startIndex: number, endIndex: number): Array;

    /**
     * Returns the number of elements in the specified array.
     * @param array - The array.
     * @returns The number.
     */
    export function CountOf(array: Array): number;

    /**
     * Returns an initialized empty Array.
     * @returns The array.
     */
    export function EmptyArray(): Array;

    /**
     * Returns the first value of the specified Array.
     * @param array - The array.
     * @returns The value.
     */
    export function FirstOf(array: Array): Any;

    /**
     * Returns the value at the end of the specified Array.
     * @param array - The array.
     * @returns The value.
     */
    export function LastOf(array: Array): Any;

    /**
     * Returns a random value from the specified Array.
     * @param array - The array.
     * @returns The value.
     */
    export function RandomValueInArray(array: Array): Any;

    /**
     * Returns a copy of the specified Array with the values in a random order.
     * @param array - The array.
     * @returns The array.
     */
    export function RandomizedArray(array: Array): Array;

    /**
     * Returns a sorted version of the specified Array given a Number value to sort by (ascending). CurrentArrayElement can be utilized to represent each value in the Array. In the following example, CurrentArrayElement is used to represent each Player in AllPlayers. GetGameModeScore is used with CurrentArrayElement to return the score, used as a rank, to sort the Array in ascending order.
     * @param array - The array.
     * @param index - The index.
     * @returns The array.
     */
    export function SortedArray(array: Array, index: number): Array;

    /**
     * Returns the value found at a provided index of an array.
     * @param array - The array.
     * @param index - The index.
     * @returns The value.
     */
    export function ValueInArray(array: Array, index: number): Any;

    /**
     * Returns all objects of type SFX.
     * @returns The array.
     */
    export function GetAllSFXs(): Array;

    /**
     * Returns all objects of type VO.
     * @returns The array.
     */
    export function GetAllVOs(): Array;

    /**
     * Returns the SFX object corresponding to the provided id.
     *
     * Returns the SFX corresponding to the provided id.
     * @param objId - The id of the SFX to get.
     * @returns SFX The SFX object.
     */
    export function GetSFX(objId: number): SFX;

    /**
     * Returns the VO corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The vo.
     */
    export function GetVO(objId: number): VO;

    /**
     * Returns all objects of type FixedCamera.
     * @returns The array.
     */
    export function GetAllFixedCameras(): Array;

    /**
     * Returns the FixedCamera corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The fixed camera.
     */
    export function GetFixedCamera(objId: number): FixedCamera;

    /**
     * Returns all objects of type VFX.
     * @returns The array.
     */
    export function GetAllVFXs(): Array;

    /**
     * Returns the VFX corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The vfx.
     */
    export function GetVFX(objId: number): VFX;

    /**
     * Returns all objects of type SpawnPoint.
     * @returns The array.
     */
    export function GetAllSpawnPoints(): Array;

    /**
     * Returns the SpawnPoint corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The spawn point.
     */
    export function GetSpawnPoint(objId: number): SpawnPoint;

    /**
     * Returns all objects of type RingOfFire.
     * @returns The array.
     */
    export function GetAllRingsOfFire(): Array;

    /**
     * Returns the current gamemode score of the provided player or team.
     * @param player - The player.
     * @returns The number.
     */
    export function GetGameModeScore(player: Player): number;

    /**
     * Returns the current gamemode score of the provided player or team.
     * @param team - The team.
     * @returns The number.
     */
    export function GetGameModeScore(team: Team): number;

    /**
     * Returns the amount of time elapsed (seconds) in the current gamemode.
     * @returns The number.
     */
    export function GetMatchTimeElapsed(): number;

    /**
     * Returns the amount of time left (in seconds) in the current gamemode.
     * @returns The number.
     */
    export function GetMatchTimeRemaining(): number;

    /**
     * Returns the RingOfFire corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The ring of fire.
     */
    export function GetRingOfFire(objId: number): RingOfFire;

    /**
     * Returns the time limit set for the gamemode (in seconds).
     * @returns The number.
     */
    export function GetRoundTime(): number;

    /**
     * Returns the gamemode target score needed for victory.
     * @returns The number.
     */
    export function GetTargetScore(): number;

    /**
     * Returns true if the provided team is using soldiers from the specified faction.
     * @param team - The team.
     * @param factions - The factions.
     * @returns Whether the condition holds.
     */
    export function IsFaction(team: Team, factions: Factions): boolean;

    /**
     * Returns a new RaycastFilter object with all values set to false
     * @returns The raycast filter.
     */
    export function CreateRaycastFilter(): RaycastFilter;

    /**
     * Returns all objects of type AreaTrigger.
     * @returns The array.
     */
    export function GetAllAreaTriggers(): Array;

    /**
     * Returns all objects of type BlockingSphere.
     * @returns The array.
     */
    export function GetAllBlockingSpheres(): Array;

    /**
     * Returns all objects of type DamageVolume.
     * @returns The array.
     */
    export function GetAllDamageVolumes(): Array;

    /**
     * Returns all objects of type EmplacementSpawner.
     * @returns The array.
     */
    export function GetAllEmplacementSpawners(): Array;

    /**
     * Returns all objects of type InteractPoint.
     * @returns The array.
     */
    export function GetAllInteractPoints(): Array;

    /**
     * Returns all objects of type LootSpawner.
     * @returns The array.
     */
    export function GetAllLootSpawners(): Array;

    /**
     * Returns all objects of type Spawner.
     * @returns The array.
     */
    export function GetAllSpawners(): Array;

    /**
     * Returns all objects of type VL7Cloud.
     * @returns The array.
     */
    export function GetAllVL7Clouds(): Array;

    /**
     * Returns all objects of type VehicleSpawner.
     * @returns The array.
     */
    export function GetAllVehicleSpawners(): Array;

    /**
     * Returns the AreaTrigger corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The area trigger.
     */
    export function GetAreaTrigger(objId: number): AreaTrigger;

    /**
     * Returns the BlockingSphere corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The blocking sphere.
     */
    export function GetBlockingSphere(objId: number): BlockingSphere;

    /**
     * Returns the value of the target BlockingSphere boolean parameter.
     * @param blockingSphere - The blocking sphere.
     * @param boolParam - The bool param.
     * @returns Whether the condition holds.
     */
    export function GetBlockingSphereBoolParam(
        blockingSphere: BlockingSphere,
        boolParam: BlockingSphereBoolParam
    ): boolean;

    /**
     * Returns the radius of a BlockingSphere.
     * @param blockingSphere - The blocking sphere.
     * @returns The number.
     */
    export function GetBlockingSphereRadius(blockingSphere: BlockingSphere): number;

    /**
     * Returns the DamageVolume corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The damage volume.
     */
    export function GetDamageVolume(objId: number): DamageVolume;

    /**
     * Returns the EmplacementSpawner corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The emplacement spawner.
     */
    export function GetEmplacementSpawner(objId: number): EmplacementSpawner;

    /**
     * Returns the World Position of the Golmud Moving Train. (Only on Golmud Railway map)
     * @returns The vector.
     */
    export function GetGolmudTrainLocation(): Vector;

    /**
     * Returns the InteractPoint corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The interact point.
     */
    export function GetInteractPoint(objId: number): InteractPoint;

    /**
     * Returns the LootSpawner corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The loot spawner.
     */
    export function GetLootSpawner(objId: number): LootSpawner;

    /**
     * Returns the id corresponding to the provided object.
     * @param object - The object.
     * @returns The number.
     */
    export function GetObjId(object: mod.Object): number;

    /**
     * Returns if a specific raycast filter is enabled or not
     * @param filter - The filter.
     * @param filterEnum - The filter enum.
     * @returns Whether the condition holds.
     */
    export function GetRaycastFilter(filter: RaycastFilter, filterEnum: RaycastFilters): boolean;

    /**
     * Returns the spatial object corresponding to the provided id.
     * @param spatialObjectNumber - The spatial object number.
     * @returns The spatial object.
     */
    export function GetSpatialObject(spatialObjectNumber: number): SpatialObject;

    /**
     * Returns the Spawner corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The spawner.
     */
    export function GetSpawner(objId: number): Spawner;

    /**
     * Returns the VL7Cloud corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The vl7 cloud.
     */
    export function GetVL7Cloud(objId: number): VL7Cloud;

    /**
     * Returns the VehicleSpawner corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The vehicle spawner.
     */
    export function GetVehicleSpawner(objId: number): VehicleSpawner;

    /**
     * Returns the beaufort scale of the Water.
     * @returns The number.
     */
    export function GetWaterBeaufortScale(): number;

    /**
     * Returns the Water height.
     * @returns The number.
     */
    export function GetWaterHeight(): number;

    /**
     * Returns a boolean value based on if water is enabled.
     * @returns Whether the condition holds.
     */
    export function GetWaterIsEnabled(): boolean;

    /**
     * Returns the wave amplitude of the Water.
     * @returns The number.
     */
    export function GetWaterWaveAmplitude(): number;

    /**
     * Returns true if the provided map is the name of the current map.
     * Note: This function currently does not work at all.
     * @param maps - The map to check.
     * @returns boolean True if the provided map is the name of the current map, false otherwise.
     */
    export function IsCurrentMap(maps: Maps): boolean;

    /**
     * Spawns an object at runtime. Returns an object id if the object supports it, otherwise -1
     * @param prefabEnum - The prefab enum.
     * @param position - The position.
     * @param rotation - The rotation.
     * @param scale - The scale.
     * @returns The value.
     */
    export function SpawnObject(
        prefabEnum:
            | RuntimeSpawn_Common
            | RuntimeSpawn_Abbasid
            | RuntimeSpawn_Aftermath
            | RuntimeSpawn_Badlands
            | RuntimeSpawn_Battery
            | RuntimeSpawn_Capstone
            | RuntimeSpawn_Contaminated
            | RuntimeSpawn_Dumbo
            | RuntimeSpawn_Eastwood
            | RuntimeSpawn_FireStorm
            | RuntimeSpawn_Limestone
            | RuntimeSpawn_Outskirts
            | RuntimeSpawn_Subsurface
            | RuntimeSpawn_Tungsten
            | RuntimeSpawn_Granite_Downtown
            | RuntimeSpawn_Granite_Marina
            | RuntimeSpawn_Granite_MilitaryRnD
            | RuntimeSpawn_Granite_MilitaryStorage
            | RuntimeSpawn_Granite_ResidentialNorth
            | RuntimeSpawn_Granite_TechCenter
            | RuntimeSpawn_Granite_Underground
            | RuntimeSpawn_Sand
            | RuntimeSpawn_GolmudRailway
            | RuntimeSpawn_Plaza
            | RuntimeSpawn_Isolated
            | RuntimeSpawn_Ocean
            | RuntimeSpawn_Atoll
            | RuntimeSpawn_Granite_Carrier
            | RuntimeSpawn_DryLake
            | RuntimeSpawn_Paradise
            | RuntimeSpawn_Dough,
        position: Vector,
        rotation: Vector,
        scale: Vector
    ): Any;

    /**
     * Spawns an object at runtime. Returns an object id if the object supports it, otherwise -1
     * @param prefabEnum - The prefab enum.
     * @param position - The position.
     * @param rotation - The rotation.
     * @returns The value.
     */
    export function SpawnObject(
        prefabEnum:
            | RuntimeSpawn_Common
            | RuntimeSpawn_Abbasid
            | RuntimeSpawn_Aftermath
            | RuntimeSpawn_Badlands
            | RuntimeSpawn_Battery
            | RuntimeSpawn_Capstone
            | RuntimeSpawn_Contaminated
            | RuntimeSpawn_Dumbo
            | RuntimeSpawn_Eastwood
            | RuntimeSpawn_FireStorm
            | RuntimeSpawn_Limestone
            | RuntimeSpawn_Outskirts
            | RuntimeSpawn_Subsurface
            | RuntimeSpawn_Tungsten
            | RuntimeSpawn_Granite_Downtown
            | RuntimeSpawn_Granite_Marina
            | RuntimeSpawn_Granite_MilitaryRnD
            | RuntimeSpawn_Granite_MilitaryStorage
            | RuntimeSpawn_Granite_ResidentialNorth
            | RuntimeSpawn_Granite_TechCenter
            | RuntimeSpawn_Granite_Underground
            | RuntimeSpawn_Sand
            | RuntimeSpawn_GolmudRailway
            | RuntimeSpawn_Plaza
            | RuntimeSpawn_Isolated
            | RuntimeSpawn_Ocean
            | RuntimeSpawn_Atoll
            | RuntimeSpawn_Granite_Carrier
            | RuntimeSpawn_DryLake
            | RuntimeSpawn_Paradise
            | RuntimeSpawn_Dough,
        position: Vector,
        rotation: Vector
    ): Any;

    /**
     * Returns a boolean value based on whether both of the provided inputs return true.
     * Note: This does not short-circuit. All inputs will be evaluated if they are derived from function calls.
     * @param boolean0 - The first boolean value.
     * @param boolean1 - The second boolean value.
     * @returns boolean True if both boolean values are true, false otherwise.
     */
    export function And(boolean0: boolean, boolean1: boolean): boolean;

    /**
     * Returns a boolean indicating if two values are equal to each other.
     * @param left - The left.
     * @param right - The right.
     * @returns Whether the condition holds.
     */
    export function Equals(left: Any, right: Any): boolean;

    /**
     * Returns a boolean indicating if the 1st provided value is greater than the 2nd provided value.
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns Whether the condition holds.
     */
    export function GreaterThan(number0: number, number1: number): boolean;

    /**
     * Returns a boolean indicating if the 1st provided value is greater than the 2nd provided value.
     * @param left - The left.
     * @param right - The right.
     * @returns Whether the condition holds.
     */
    export function GreaterThanEqualTo(left: number, right: number): boolean;

    /**
     * Tertiary operator. If condition is true, return the first value. Otherwise return the second value.
     * Note: Both `trueValue` and `falseValue` will be evaluated if they are derived from function calls.
     * @param condition - The condition to evaluate.
     * @param trueValue - The value to return if the condition is true.
     * @param falseValue - The value to return if the condition is false.
     * @returns Any The value of the condition.
     */
    export function IfThenElse(condition: boolean, trueValue: Any, falseValue: Any): Any;

    /**
     * Returns true if the provided value is equal to the specified type.
     * @param value - The value.
     * @param type - The type.
     * @returns Whether the condition holds.
     */
    export function IsType(value: Any, type: Types): boolean;

    /**
     * Returns whether a value is undefined, such as when a function cannot return a valid value.
     * @param value - The value.
     * @returns Whether the condition holds.
     */
    export function IsUndefined(value: Any): boolean;

    /**
     * Returns whether a value is defined and if object reference is valid for object values.
     * @param value - The value.
     * @returns Whether the condition holds.
     */
    export function IsValid(value: Any): boolean;

    /**
     * Calls a javascript value function.
     * @param valueName - The value name.
     * @param valueArg0 - The value arg0.
     * @param valueArg1 - The value arg1.
     * @returns The value.
     */
    export function JsValue(valueName: string, valueArg0: Any, valueArg1: Any): Any;

    /**
     * Returns a boolean indicating if the 1st provided value is less than the 2nd provided value.
     * @param left - The left.
     * @param right - The right.
     * @returns Whether the condition holds.
     */
    export function LessThan(left: number, right: number): boolean;

    /**
     * Returns a boolean indicating if the 1st provided value is less than or equal to the 2nd provided value.
     * @param left - The left.
     * @param right - The right.
     * @returns Whether the condition holds.
     */
    export function LessThanEqualTo(left: number, right: number): boolean;

    /**
     * Return a boolean of the opposite value of the boolean input.
     * @param boolean - The boolean.
     * @returns Whether the condition holds.
     */
    export function Not(boolean: boolean): boolean;

    /**
     * Returns a boolean indicating if two values are not equal to each other.
     * @param left - The left.
     * @param right - The right.
     * @returns Whether the condition holds.
     */
    export function NotEqualTo(left: Any, right: Any): boolean;

    /**
     * Returns a boolean based on whether either of the two inputs are true.
     * Note: This does not short-circuit. All inputs will be evaluated if they are derived from function calls.
     * @param boolean0 - The first boolean value.
     * @param boolean1 - The second boolean value.
     * @returns boolean True if either boolean value is true, false otherwise.
     */
    export function Or(boolean0: boolean, boolean1: boolean): boolean;

    /**
     * Returns true if the provided boolean inputs return different values.
     * @param boolean0 - The boolean0.
     * @param boolean1 - The boolean1.
     * @returns Whether the condition holds.
     */
    export function Xor(boolean0: boolean, boolean1: boolean): boolean;

    /**
     * Returns a string containing the concatenation of two strings.
     * @param string0 - The first string.
     * @param string1 - The second string.
     * @returns string The concatenated string.
     */
    export function Concat(string0: string, string1: string): string;

    /**
     * Returns the unsigned value of the provided number input.
     * @param number - The number.
     * @returns The number.
     */
    export function AbsoluteValue(number: number): number;

    /**
     * Returns the sum of two numbers or two vector values.
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function Add(number0: number, number1: number): number;

    /**
     * Returns the sum of two numbers or two vector values.
     * @param vector0 - The vector0.
     * @param vector1 - The vector1.
     * @returns The vector.
     */
    export function Add(vector0: Vector, vector1: Vector): Vector;

    /**
     * Returns the angle (in degrees) between two provided vector values.
     * @param vector0 - The vector0.
     * @param vector1 - The vector1.
     * @returns The number.
     */
    export function AngleBetweenVectors(vector0: Vector, vector1: Vector): number;

    /**
     * Returns the difference between two angles (in degrees).
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function AngleDifference(number0: number, number1: number): number;

    /**
     * Returns the inverse cosine of a provided number value in degrees.
     * @param number - The number.
     * @returns The number.
     */
    export function ArccosineInDegrees(number: number): number;

    /**
     * Returns the inverse cosine of a provided number value in radians.
     * @param number - The number.
     * @returns The number.
     */
    export function ArccosineInRadians(number: number): number;

    /**
     * Returns the inverse sine of a provided number value in degrees.
     * @param number - The number.
     * @returns The number.
     */
    export function ArcsineInDegrees(number: number): number;

    /**
     * Returns the inverse sine of a provided number value in radians.
     * @param number - The number.
     * @returns The number.
     */
    export function ArcsineInRadians(number: number): number;

    /**
     * Returns the inverse tangent of a provided number value in degrees.
     * @param number - The number.
     * @returns The number.
     */
    export function ArctangentInDegrees(number: number): number;

    /**
     * Returns the inverse tangent of a provided number value in radians.
     * @param number - The number.
     * @returns The number.
     */
    export function ArctangentInRadians(number: number): number;

    /**
     * Returns the value rounded up to the nearest integer.
     * @param number - The number.
     * @returns The number.
     */
    export function Ceiling(number: number): number;

    /**
     * Returns the cosine value of a specified angle in degrees.
     * @param number - The number.
     * @returns The number.
     */
    export function CosineFromDegrees(number: number): number;

    /**
     * Returns the cosine value of a specified angle in radians.
     * @param number - The number.
     * @returns The number.
     */
    export function CosineFromRadians(number: number): number;

    /**
     * Creates a Transform from Position and Rotation Vectors
     * @param position - The position.
     * @param rotation - The rotation.
     * @returns The transform.
     */
    export function CreateTransform(position: Vector, rotation: Vector): Transform;

    /**
     * Returns a vector composed of three provided 'X' (left), 'Y' (up), and 'Z' (forward) values.
     * Note: Eastwards is positive, and Northbound is negative.
     * @param number0 - The X value (left).
     * @param number1 - The Y value (up).
     * @param number2 - The Z value (forward).
     * @returns Vector The created vector.
     */
    export function CreateVector(number0: number, number1: number, number2: number): Vector;

    /**
     * Returns the cross product between two vector values. If the two vector inputs are parallel, the result will be zero.
     * @param vector0 - The vector0.
     * @param vector1 - The vector1.
     * @returns The vector.
     */
    export function CrossProduct(vector0: Vector, vector1: Vector): Vector;

    /**
     * Returns a value in radians from a specified value in degrees.
     * @param number - The number.
     * @returns The number.
     */
    export function DegreesToRadians(number: number): number;

    /**
     * Returns a directional vector from the provided horizontal (yaw) and vertical (pitch) angles (in degrees).
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The vector.
     */
    export function DirectionFromAngles(number0: number, number1: number): Vector;

    /**
     * Returns the direction, or normalized vector, from a starting position and ending position.
     * @param vector0 - The vector0.
     * @param vector1 - The vector1.
     * @returns The vector.
     */
    export function DirectionTowards(vector0: Vector, vector1: Vector): Vector;

    /**
     * Returns the distance between a starting position and ending position.
     * @param vector0 - The vector0.
     * @param vector1 - The vector1.
     * @returns The number.
     */
    export function DistanceBetween(vector0: Vector, vector1: Vector): number;

    /**
     * Returns the ratio between two number values or a vector and number value. A vector divided by a number will yield a scaled vector.
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function Divide(number0: number, number1: number): number;

    /**
     * Returns the ratio between two number values or a vector and number value. A vector divided by a number will yield a scaled vector.
     * @param vector - The vector.
     * @param number - The number.
     * @returns The vector.
     */
    export function Divide(vector: Vector, number: number): Vector;

    /**
     * Returns the dot product between two vector values. If the two values are orthogonal to each other, the result will be zero.
     * @param vector0 - The vector0.
     * @param vector1 - The vector1.
     * @returns The number.
     */
    export function DotProduct(vector0: Vector, vector1: Vector): number;

    /**
     * Returns the value rounded down to the nearest integer.
     * @param number - The number.
     * @returns The number.
     */
    export function Floor(number: number): number;

    /**
     * Returns the greater of the two number values provided.
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function Max(number0: number, number1: number): number;

    /**
     * Returns the remainder of the 1st provided value divided by the 2nd provided value.
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function Modulo(number0: number, number1: number): number;

    /**
     * Returns the product of two number values or the product of a vector and number value.
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function Multiply(number0: number, number1: number): number;

    /**
     * Returns the product of two number values or the product of a vector and number value.
     * @param vector - The vector.
     * @param number - The number.
     * @returns The vector.
     */
    export function Multiply(vector: Vector, number: number): Vector;

    /**
     * Returns a unit-length normalization of a vector.
     * @param vector - The vector.
     * @returns The vector.
     */
    export function Normalize(vector: Vector): Vector;

    /**
     * Returns the constant value 3.14159
     * @returns The number.
     */
    export function Pi(): number;

    /**
     * Returns a value in degrees from a specified value in radians.
     * @param number - The number.
     * @returns The number.
     */
    export function RadiansToDegrees(number: number): number;

    /**
     * Returns the 1st provided value raised to the power of the 2nd provided value.
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function RaiseToPower(number0: number, number1: number): number;

    /**
     * Returns a random number between a specified minimum and maximum value (inclusive).
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function RandomReal(number0: number, number1: number): number;

    /**
     * Returns a whole number rounded from the input value. The value rounds up if the decimal of the number is greater than or equal to 0.5, and rounds down if it is less than 0.5.
     * @param number - The number.
     * @returns The number.
     */
    export function RoundToInteger(number: number): number;

    /**
     * Returns the sine value of a specified angle in degrees.
     * @param number - The number.
     * @returns The number.
     */
    export function SineFromDegrees(number: number): number;

    /**
     * Returns the sine value of a specified angle in radians.
     * @param number - The number.
     * @returns The number.
     */
    export function SineFromRadians(number: number): number;

    /**
     * Returns the square root of a provided number value.
     * @param number - The number.
     * @returns The number.
     */
    export function SquareRoot(number: number): number;

    /**
     * Returns the difference between two number values or two vector values.
     * @param number0 - The number0.
     * @param number1 - The number1.
     * @returns The number.
     */
    export function Subtract(number0: number, number1: number): number;

    /**
     * Returns the difference between two number values or two vector values.
     * @param vector0 - The first vector.
     * @param vector1 - The second vector.
     * @returns Vector The difference between the two vectors.
     */
    export function Subtract(vector0: Vector, vector1: Vector): Vector;

    /**
     * Returns the tangent value of a specified angle in degrees.
     * @param number - The number.
     * @returns The number.
     */
    export function TangentFromDegrees(number: number): number;

    /**
     * Returns the tangent value of a specified angle in radians.
     * @param number - The number.
     * @returns The number.
     */
    export function TangentFromRadians(number: number): number;

    /**
     * Returns an array of all capture points within a game.
     * @deprecated The method should not be used
     * @returns The array.
     */
    export function AllCapturePoints(): Array;

    /**
     * Returns all objects of type CapturePoint.
     * @returns The array.
     */
    export function GetAllCapturePoints(): Array;

    /**
     * Returns the capture point corresponding to the provided id.
     *
     * Returns the CapturePoint corresponding to the provided id.
     * @param objId - The ObjId of the CapturePoint.
     * @returns CapturePoint The CapturePoint object.
     */
    export function GetCapturePoint(objId: number): CapturePoint;

    /**
     * Returns a number from zero to one corresponding to the capture progress of the provided capture point.
     * @param capturePoint - The capture point.
     * @returns The number.
     */
    export function GetCaptureProgress(capturePoint: CapturePoint): number;

    /**
     * Returns the current owner team corresponding to the provided capture point.
     * @param capturePoint - The capture point.
     * @returns The team.
     */
    export function GetCurrentOwnerTeam(capturePoint: CapturePoint): Team;

    /**
     * Returns the team of the team currently capturing the provided capture point.
     * @param capturePoint - The capture point.
     * @returns The team.
     */
    export function GetOwnerProgressTeam(capturePoint: CapturePoint): Team;

    /**
     * Returns an array of all players within the boundaries of a provided capture point.
     * @param capturePoint - The capture point.
     * @returns The array.
     */
    export function GetPlayersOnPoint(capturePoint: CapturePoint): Array;

    /**
     * Returns the previous owner team corresponding to the provided capture point.
     * @param capturePoint - The capture point.
     * @returns The team.
     */
    export function GetPreviousOwnerTeam(capturePoint: CapturePoint): Team;

    /**
     * Returns all objects of type HQ.
     * @returns The array.
     */
    export function GetAllHQs(): Array;

    /**
     * Returns the HQ object corresponding to the provided id.
     * Note that HQ_PlayerSpawner has to be placed in Godot scene, assigned an ObjId and a HQArea(CollisionPolygon3D).
     *
     * Returns the HQ corresponding to the provided id.
     * @param objId - The ObjId of the HQ_PlayerSpawner.
     * @returns HQ The HQ object.
     */
    export function GetHQ(objId: number): HQ;

    /**
     * Returns all objects of type Bomb.
     * @returns The array.
     */
    export function GetAllBombs(): Array;

    /**
     * Returns all objects of type MCOM.
     * @returns The array.
     */
    export function GetAllMCOMs(): Array;

    /**
     * Returns all objects of type Sector.
     * @returns The array.
     */
    export function GetAllSectors(): Array;

    /**
     * Returns the Bomb corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The bomb.
     */
    export function GetBomb(objId: number): Bomb;

    /**
     * Returns the MCOM corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The mcom.
     */
    export function GetMCOM(objId: number): MCOM;

    /**
     * Returns the Sector corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The sector.
     */
    export function GetSector(objId: number): Sector;

    /**
     * Return the average  Portal processing frame time
     * @returns The number.
     */
    export function GetPortalAverageFrameTime(): number;

    /**
     * Return average Server side frame time
     * @returns The number.
     */
    export function GetServerAverageFrameTime(): number;

    /**
     * Returns an array of all players within a game.
     * @deprecated The method should not be used
     * @returns The array.
     */
    export function AllPlayers(): Array;

    /**
     * Returns the closest alive player to a provided position.
     * Note: If no players are alive when this block is called, the returned player will be invalid.
     *
     * Returns the closest alive player to a provided position. Can be filtered using a team. Note: If no players are alive when this block is called, the returned player will be invalid.
     * @param vector - The position to find the closest player to.
     * @returns Player The closest player.
     */
    export function ClosestPlayerTo(vector: Vector): Player;

    /**
     * Returns the closest alive player, on a specific team, to a provided position.
     * Note: If no players are alive when this block is called, the returned player will be invalid.
     *
     * Returns the closest alive player to a provided position. Can be filtered using a team. Note: If no players are alive when this block is called, the returned player will be invalid.
     * @param vector - The position to find the closest player to.
     * @param team - The team to filter the players by.
     * @returns Player The closest player.
     */
    export function ClosestPlayerTo(vector: Vector, team: Team): Player;

    /**
     * Returns the farthest alive player from a provided position.
     * Note: If no players are alive when this block is called, the returned player will be invalid.
     *
     * Returns the farthest alive player from a provided position. Can be filtered using a team. Note: If no players are alive when this block is called, the returned player will be invalid.
     * @param vector - The position to find the farthest player from.
     * @returns Player The farthest player.
     */
    export function FarthestPlayerFrom(vector: Vector): Player;

    /**
     * Returns the farthest alive player, on a specific team, from a provided position.
     * Note: If no players are alive when this block is called, the returned player will be invalid.
     *
     * Returns the farthest alive player from a provided position. Can be filtered using a team. Note: If no players are alive when this block is called, the returned player will be invalid.
     * @param vector - The position to find the farthest player from.
     * @param team - The team to filter the players by.
     * @returns Player The farthest player.
     */
    export function FarthestPlayerFrom(vector: Vector, team: Team): Player;

    /**
     * Returns all objects of type Player.
     * @returns The array.
     */
    export function GetAllPlayers(): Array;

    /**
     * Returns the Player corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The player.
     */
    export function GetPlayer(objId: number): Player;

    /**
     * Returns the total amount of deaths for the target player.
     * @param player - The player.
     * @returns The number.
     */
    export function GetPlayerDeaths(player: Player): number;

    /**
     * Returns the total amount of kills for the target player.
     * @param player - The player.
     * @returns The number.
     */
    export function GetPlayerKills(player: Player): number;

    /**
     * Returns the squad object corresponding to the provided player, or team/squad id.
     * @param player - The player.
     * @returns The squad.
     */
    export function GetSquad(player: Player): Squad;

    /**
     * Returns the squad object corresponding to the provided player, or team/squad id.
     * @param teamIdNumber - The team id number.
     * @param squadIdNumber - The squad id number.
     * @returns The squad.
     */
    export function GetSquad(teamIdNumber: number, squadIdNumber: number): Squad;

    /**
     * Returns a string of the name of the provided squad.
     * @param arg0 - The arg0.
     * @returns The string.
     */
    export function GetSquadName(arg0: Squad): string;

    /**
     * Returns the team object of the specified player.
     *
     * Returns the team value of the specified player OR the corresponding team of the provided number.
     * @param player - The player to get the team of.
     * @returns Team The team object.
     */
    export function GetTeam(player: Player): Team;

    /**
     * Returns the team object of the provided team id number.
     * Team 0 is neutral/none, while all other team values up to 32 are valid.
     *
     * Returns the team value of the specified player OR the corresponding team of the provided number.
     * @param teamId - The id of the team to get.
     * @returns Team The team object.
     */
    export function GetTeam(teamId: number): Team;

    /**
     * Returns true if the provided player is valid.
     * @param player - The player.
     * @returns Whether the condition holds.
     */
    export function IsPlayerValid(player: Player): boolean;

    /**
     * Returns a boolean checking to see if provided player is the leader of their squad.
     * @param player - The player.
     * @returns Whether the condition holds.
     */
    export function IsSquadLeader(player: Player): boolean;

    /**
     * Creates and returns a new weapon package.
     * @returns The weapon package.
     */
    export function CreateNewWeaponPackage(): WeaponPackage;

    /**
     * Returns a boolean indicating if the victim was damaged by the provided damage type.
     * @param damageType - The damage type.
     * @param playerDamageTypes - The player damage types.
     * @returns Whether the condition holds.
     */
    export function EventDamageTypeCompare(damageType: DamageType, playerDamageTypes: PlayerDamageTypes): boolean;

    /**
     * Returns a boolean indicating if the victim died by the provided death type.
     * @param deathType - The death type.
     * @param playerDeathTypes - The player death types.
     * @returns Whether the condition holds.
     */
    export function EventDeathTypeCompare(deathType: DeathType, playerDeathTypes: PlayerDeathTypes): boolean;

    /**
     * Returns a boolean indicating if the given weapon unlock is equivalent to the provided ability.
     * @param eventWeapon - The event weapon.
     * @param weapon - The weapon.
     * @returns Whether the condition holds.
     */
    export function EventWeaponCompare(eventWeapon: WeaponUnlock, weapon: Weapons): boolean;

    /**
     * Returns a boolean indicating if the given weapon unlock is equivalent to the provided ability.
     * @param eventWeapon - The event weapon.
     * @param gadget - The gadget.
     * @returns Whether the condition holds.
     */
    export function EventWeaponCompare(eventWeapon: WeaponUnlock, gadget: Gadgets): boolean;

    /**
     * Returns the target player loaded ammo of the provided inventory slots.
     * @param player - The player.
     * @param inventorySlots - The inventory slots.
     * @returns The number.
     */
    export function GetInventoryAmmo(player: Player, inventorySlots: InventorySlots): number;

    /**
     * Returns the target player magazine ammo of the provided inventory slots.
     * @param player - The player.
     * @param inventorySlots - The inventory slots.
     * @returns The number.
     */
    export function GetInventoryMagazineAmmo(player: Player, inventorySlots: InventorySlots): number;

    /**
     * Returns the value of the target player state.
     * @param player - The player to get the soldier state of.
     * @param soldierStateNumber - The soldier state number to get the value of.
     * @returns number The value of the soldier state.
     */
    export function GetSoldierState(player: Player, soldierStateNumber: SoldierStateNumber): number;

    /**
     * Returns the value of the target player state.
     * @param player - The player to get the soldier state of.
     * @param soldierStateBool - The soldier state boolean to get the value of.
     * @returns boolean The value of the soldier state.
     */
    export function GetSoldierState(player: Player, soldierStateBool: SoldierStateBool): boolean;

    /**
     * Returns the value of the target player state.
     * Do not use this to get a player's position, as it is much less efficient that `mod.GetObjectPosition(player)`.
     * @param player - The player to get the soldier state of.
     * @param soldierStateVector - The soldier state vector to get the value of.
     * @returns Vector The value of the soldier state.
     */
    export function GetSoldierState(player: Player, soldierStateVector: SoldierStateVector): Vector;

    /**
     * Returns a boolean indicating if the provided player has the specified ability.
     * @param player - The player.
     * @param weapon - The weapon.
     * @returns Whether the condition holds.
     */
    export function HasEquipment(player: Player, weapon: Weapons): boolean;

    /**
     * Returns a boolean indicating if the provided player has the specified ability.
     * @param player - The player.
     * @param gadget - The gadget.
     * @returns Whether the condition holds.
     */
    export function HasEquipment(player: Player, gadget: Gadgets): boolean;

    /**
     * Returns true whether or not the active inventory slot of the target player is the provided inventory slots.
     * @param player - The player.
     * @param inventorySlots - The inventory slots.
     * @returns Whether the condition holds.
     */
    export function IsInventorySlotActive(player: Player, inventorySlots: InventorySlots): boolean;

    /**
     * Returns true if the provided player is using the specified class.
     * @param player - The player.
     * @param soldierClass - The soldier class.
     * @returns Whether the condition holds.
     */
    export function IsSoldierClass(player: Player, soldierClass: SoldierClass): boolean;

    /**
     * Returns the backward directional vector of (0, 0, 1).
     * @returns The vector.
     */
    export function BackwardVector(): Vector;

    /**
     * Returns the downward directional vector of (0, -1, 0).
     * @returns The vector.
     */
    export function DownVector(): Vector;

    /**
     * Returns the forward directional vector of (0, 0, -1).
     * @returns The vector.
     */
    export function ForwardVector(): Vector;

    /**
     * Returns the position vector of the provided object.
     * @param object - The object.
     * @returns The vector.
     */
    export function GetObjectPosition(object: mod.Object): Vector;

    /**
     * Returns the rotation vector of the provided object.
     * @param object - The object.
     * @returns The vector.
     */
    export function GetObjectRotation(object: mod.Object): Vector;

    /**
     * Returns the transform vector of the provided object.
     * @param object - The object.
     * @returns The transform.
     */
    export function GetObjectTransform(object: mod.Object): Transform;

    /**
     * Returns the position of a Transform as a Vector
     * @param transform - The transform.
     * @returns The vector.
     */
    export function GetTransformPosition(transform: Transform): Vector;

    /**
     * Returns the rotation of a Transform as a Vector
     * @param transform - The transform.
     * @returns The vector.
     */
    export function GetTransformRotation(transform: Transform): Vector;

    /**
     * Returns the leftward directional vector of (-1, 0, 0).
     * @returns The vector.
     */
    export function LeftVector(): Vector;

    /**
     * Converts the provided world position to the corresponding position in local player space.
     * @param vector - The vector.
     * @param player - The player.
     * @returns The vector.
     */
    export function LocalPositionOf(vector: Vector, player: Player): Vector;

    /**
     * Converts the provided world vector to the corresponding vector in local player space.
     * @param vector - The vector.
     * @param player - The player.
     * @returns The vector.
     */
    export function LocalVectorOf(vector: Vector, player: Player): Vector;

    /**
     * Returns the rightward directional vector of (1, 0, 0).
     * @returns The vector.
     */
    export function RightVector(): Vector;

    /**
     * Returns the upward directional vector of (0, 1, 0).
     * @returns The vector.
     */
    export function UpVector(): Vector;

    /**
     * Returns the displacement vector from a starting position to an ending position.
     * @param vector0 - The vector0.
     * @param vector1 - The vector1.
     * @returns The vector.
     */
    export function VectorTowards(vector0: Vector, vector1: Vector): Vector;

    /**
     * Converts the provided local player position to the corresponding position in the world space.
     * @param vector - The vector.
     * @param player - The player.
     * @returns The vector.
     */
    export function WorldPositionOf(vector: Vector, player: Player): Vector;

    /**
     * Converts the provided local player vector to the corresponding vector in the world space.
     * @param vector - The vector.
     * @param player - The player.
     * @returns The vector.
     */
    export function WorldVectorOf(vector: Vector, player: Player): Vector;

    /**
     * Returns the 'X' component of a provided vector.
     * @param vector - The vector.
     * @returns The number.
     */
    export function XComponentOf(vector: Vector): number;

    /**
     * Returns the 'Y' component of a provided vector.
     * @param vector - The vector.
     * @returns The number.
     */
    export function YComponentOf(vector: Vector): number;

    /**
     * Returns the 'Z' component of a provided vector.
     * @param vector - The vector.
     * @returns The number.
     */
    export function ZComponentOf(vector: Vector): number;

    /**
     * Returns a new GameEventNotificationData
     * @returns The game event notification data.
     */
    export function CreateGameEventNotificationData(): GameEventNotificationData;

    /**
     * Returns all objects of type WorldIcon.
     * @returns The array.
     */
    export function GetAllWorldIcons(): Array;

    /**
     * Returns the WorldIcon corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The world icon.
     */
    export function GetWorldIcon(objId: number): WorldIcon;

    /**
     * Returns a constructed message object which can be used with event game mode message, notification message, highlighted game mode message, and custom notification message.
     * The message object is created by providing a number, player, or format string (which can take up to 3 format items).
     * All strings passed as arguments must be found in the `strings.json` which is injected as `mod.stringkeys`.
     * @example
     * // strings.json has a key "Hello" with the value "Hello {}! I am {}, player number {}." and a key "World" with the value "World".
     * const message = mod.Message(mod.stringkeys.Hello, mod.stringkeys.World, player, mod.GetObjId(player));
     * @param msg - The message string, number, or player object.
     * @param msgArg0 - In the case where `msg` is a message string with `{}` placeholders, this is the first argument to replace the first placeholder.
     * @param msgArg1 - In the case where `msg` is a message string with `{}` placeholders, this is the second argument to replace the second placeholder.
     * @param msgArg2 - In the case where `msg` is a message string with `{}` placeholders, this is the third argument to replace the third placeholder.
     * @returns Message The constructed opaque message object.
     */
    export function Message(
        msg: string | number | Player,
        msgArg0: string | number | Player,
        msgArg1: string | number | Player,
        msgArg2: string | number | Player
    ): Message;

    /**
     * Returns a constructed message object which can be used with event game mode message, notification message, highlighted game mode message, and custom notification message.
     * The message object is created by providing a number, player, or format string (which can take up to 2 format items).
     * All strings passed as arguments must be found in the `strings.json` which is injected as `mod.stringkeys`.
     *
     * Returns a constructed message object which can be used with event game mode message, notification message, highlighted game mode message, and custom notification message. The message object is created by providing a number, player, or format string (which can take up to 3 format items).
     * @example
     * // strings.json has a key "Hello" with the value "Hello {}! I am {}." and a key "World" with the value "World".
     * const message = mod.Message(mod.stringkeys.Hello, mod.stringkeys.World, player);
     * @param msg - The message string, number, or player object.
     * @param msgArg0 - In the case where `msg` is a message string with `{}` placeholders, this is the first argument to replace the first placeholder.
     * @param msgArg1 - In the case where `msg` is a message string with `{}` placeholders, this is the second argument to replace the second placeholder.
     * @returns Message The constructed opaque message object.
     */
    export function Message(
        msg: string | number | Player,
        msgArg0: string | number | Player,
        msgArg1: string | number | Player
    ): Message;

    /**
     * Returns a constructed message object which can be used with event game mode message, notification message, highlighted game mode message, and custom notification message.
     * The message object is created by providing a number, player, or format string (which can take up to 1 format items).
     * All strings passed as arguments must be found in the `strings.json` which is injected as `mod.stringkeys`.
     *
     * Returns a constructed message object which can be used with event game mode message, notification message, highlighted game mode message, and custom notification message. The message object is created by providing a number, player, or format string (which can take up to 3 format items).
     * @example
     * // strings.json has a key "Hello" with the value "Hello {}!" and a key "World" with the value "World".
     * const message = mod.Message(mod.stringkeys.Hello, mod.stringkeys.World);
     * @param msg - The message string, number, or player object.
     * @param msgArg0 - In the case where `msg` is a message string with `{}` placeholders, this is the first argument to replace the first placeholder.
     * @returns Message The constructed opaque message object.
     */
    export function Message(msg: string | number | Player, msgArg0: string | number | Player): Message;

    /**
     * Returns a constructed message object which can be used with event game mode message, notification message, highlighted game mode message, and custom notification message.
     * The message object is created by providing a number, player.
     * All strings passed as arguments must be found in the `strings.json` which is injected as `mod.stringkeys`.
     *
     * Returns a constructed message object which can be used with event game mode message, notification message, highlighted game mode message, and custom notification message. The message object is created by providing a number, player, or format string (which can take up to 3 format items).
     * @example
     * // strings.json has a key "Hello" with the value "Hello!".
     * const message = mod.Message(mod.stringkeys.Hello);
     * @param msg - The message string, number, or player object.
     * @returns Message The constructed opaque message object.
     */
    export function Message(msg: string | number | Player): Message;

    /**
     * Returns the UI Widget matching the specified name.
     * @param name - The name.
     * @param searchRoot - The search root.
     * @returns The ui widget.
     */
    export function FindUIWidgetWithName(name: string, searchRoot: UIWidget): UIWidget;

    /**
     * Returns the UI Widget matching the specified name.
     * @param name - The name.
     * @returns The value.
     */
    export function FindUIWidgetWithName(name: string): Any;

    /**
     * Returns a number representing the button base alpha of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUIButtonAlphaBase(widget: UIWidget): number;

    /**
     * Returns a number representing the button disabled alpha of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUIButtonAlphaDisabled(widget: UIWidget): number;

    /**
     * Returns a number representing the button focused alpha of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUIButtonAlphaFocused(widget: UIWidget): number;

    /**
     * Returns a number representing the button hover alpha of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUIButtonAlphaHover(widget: UIWidget): number;

    /**
     * Returns a number representing the button pressed alpha of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUIButtonAlphaPressed(widget: UIWidget): number;

    /**
     * Returns a vector representing the button base color of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIButtonColorBase(widget: UIWidget): Vector;

    /**
     * Returns a vector representing the button disabled color of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIButtonColorDisabled(widget: UIWidget): Vector;

    /**
     * Returns a vector representing the button focused color of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIButtonColorFocused(widget: UIWidget): Vector;

    /**
     * Returns a vector representing the button hover color of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIButtonColorHover(widget: UIWidget): Vector;

    /**
     * Returns a vector representing the button pressed color of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIButtonColorPressed(widget: UIWidget): Vector;

    /**
     * Returns a boolean indicating the button enabled status of the specified UI Widget.
     * @param widget - The widget.
     * @returns Whether the condition holds.
     */
    export function GetUIButtonEnabled(widget: UIWidget): boolean;

    /**
     * Returns a number representing the image alpha of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUIImageAlpha(widget: UIWidget): number;

    /**
     * Returns a vector representing the image color of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIImageColor(widget: UIWidget): Vector;

    /**
     * Returns an enum value representing the image type of the specified UI Widget.
     * @param widget - The widget.
     * @returns The ui image type.
     */
    export function GetUIImageType(widget: UIWidget): UIImageType;

    /**
     * Returns the UI Root as a UI Widget.
     * @returns The ui widget.
     */
    export function GetUIRoot(): UIWidget;

    /**
     * Returns a number representing the text alpha of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUITextAlpha(widget: UIWidget): number;

    /**
     * Returns an enum value representing the text anchor of the specified UI Widget.
     * @param widget - The widget.
     * @returns The ui anchor.
     */
    export function GetUITextAnchor(widget: UIWidget): UIAnchor;

    /**
     * Returns a vector representing the text color of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUITextColor(widget: UIWidget): Vector;

    /**
     * Returns a number representing the text size of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUITextSize(widget: UIWidget): number;

    /**
     * Returns an enum value representing the anchor location of the specified UI Widget.
     * @param widget - The widget.
     * @returns The ui anchor.
     */
    export function GetUIWidgetAnchor(widget: UIWidget): UIAnchor;

    /**
     * Returns the background alpha value of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUIWidgetBgAlpha(widget: UIWidget): number;

    /**
     * Returns the background color vector of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIWidgetBgColor(widget: UIWidget): Vector;

    /**
     * Returns an enum value representing the background fill of the specified UI Widget.
     * @param widget - The widget.
     * @returns The ui bg fill.
     */
    export function GetUIWidgetBgFill(widget: UIWidget): UIBgFill;

    /**
     * Returns an enum value representing the depth of the specified UI Widget.
     * @param widget - The widget.
     * @returns The ui depth.
     */
    export function GetUIWidgetDepth(widget: UIWidget): UIDepth;

    /**
     * Returns a string containing the name of the specified UI Widget.
     * @param widget - The widget.
     * @returns The string.
     */
    export function GetUIWidgetName(widget: UIWidget): string;

    /**
     * Returns a number representing the padding value of the specified UI Widget.
     * @param widget - The widget.
     * @returns The number.
     */
    export function GetUIWidgetPadding(widget: UIWidget): number;

    /**
     * Returns the Parent UI Widget of the specified UI Widget.
     * @param widget - The widget.
     * @returns The ui widget.
     */
    export function GetUIWidgetParent(widget: UIWidget): UIWidget;

    /**
     * Returns the positional vector of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIWidgetPosition(widget: UIWidget): Vector;

    /**
     * Returns the scale vector of the specified UI Widget.
     * @param widget - The widget.
     * @returns The vector.
     */
    export function GetUIWidgetSize(widget: UIWidget): Vector;

    /**
     * Returns a boolean representing the visible state of the specified UI Widget.
     * @param widget - The widget.
     * @returns Whether the condition holds.
     */
    export function GetUIWidgetVisible(widget: UIWidget): boolean;

    /**
     * Returns a boolean indicating if the UI Widget exists.
     * @param name - The name.
     * @param searchRoot - The search root.
     * @returns Whether the condition holds.
     */
    export function HasUIWidgetWithName(name: string, searchRoot: UIWidget): boolean;

    /**
     * Returns a boolean indicating if the UI Widget exists.
     * @param name - The name.
     * @returns Whether the condition holds.
     */
    export function HasUIWidgetWithName(name: string): boolean;

    /**
     * Returns an array of all vehicles within a game.
     * @deprecated The method should not be used
     * @returns The array.
     */
    export function AllVehicles(): Array;

    /**
     * Returns a boolean indicating if the target vehicle has the same name as the provided vehicle or if it is the same type as the provided vehicle type.
     * @param vehicle - The vehicle.
     * @param vehicleList - The vehicle list.
     * @returns Whether the condition holds.
     */
    export function CompareVehicleName(vehicle: Vehicle, vehicleList: VehicleList): boolean;

    /**
     * Returns all objects of type Vehicle.
     * @returns The array.
     */
    export function GetAllVehicles(): Array;

    /**
     * Returns the Vehicle corresponding to the provided id.
     * @param objId - The obj id.
     * @returns The vehicle.
     */
    export function GetVehicle(objId: number): Vehicle;

    /**
     * Returns the vehicle used by a player.
     * @param player - The player.
     * @returns The vehicle.
     */
    export function GetVehicleFromPlayer(player: Player): Vehicle;

    /**
     * Returns the number of seats in a vehicle.
     * @param vehicle - The vehicle.
     * @returns The number.
     */
    export function GetVehicleSeatCount(vehicle: Vehicle): number;

    /**
     * Returns the value of the target vehicle state.
     * @param vehicle - The vehicle.
     * @param vehicleStateVector - The vehicle state vector.
     * @returns The vector.
     */
    export function GetVehicleState(vehicle: Vehicle, vehicleStateVector: VehicleStateVector): Vector;

    /**
     * Returns the team of the provided vehicle. Note: A vehicle that is not occupied will have a neutral team.
     * @param vehicle - The vehicle.
     * @returns The team.
     */
    export function GetVehicleTeam(vehicle: Vehicle): Team;

    /**
     * Returns a boolean indicating if the target vehicle is a occupied by a player.
     * @param vehicle - The vehicle.
     * @returns Whether the condition holds.
     */
    export function IsVehicleOccupied(vehicle: Vehicle): boolean;

    /**
     * Returns a boolean indicating if the target seat index number of target vehicle is a occupied by a player.
     * @param vehicle - The vehicle.
     * @param number - The number.
     * @returns Whether the condition holds.
     */
    export function IsVehicleSeatOccupied(vehicle: Vehicle, number: number): boolean;

    /**
     * Returns an array of all players inside a provided vehicle
     * @param vehicle - The vehicle.
     * @returns The array.
     */
    export function GetAllPlayersInVehicle(vehicle: Vehicle): Array;

    /**
     * Returns the player currently occupying the provided seat index number of the provided vehicle. Note: If no players are in the vehicle seat when this block is called, the returned player will be invalid.
     * @param vehicle - The vehicle.
     * @param number - The number.
     * @returns The player.
     */
    export function GetPlayerFromVehicleSeat(vehicle: Vehicle, number: number): Player;

    /**
     * Returns the seat index number for the target player if they are in a vehicle.
     * @param player - The player.
     * @returns The number.
     */
    export function GetPlayerVehicleSeat(player: Player): number;
}

declare const console: { log(...args: any[]): void };
