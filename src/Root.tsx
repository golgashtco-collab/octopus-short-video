import React from "react";
import { Composition } from "remotion";
import { AutumnShort } from "./autumn/AutumnShort";
import { AUTUMN_FRAMES } from "./autumn/timeline";
import { BrandBanner, BrandLogo } from "./brand/Brand";
import { BreadShort } from "./bread/BreadShort";
import { BREAD_FRAMES } from "./bread/timeline";
import { FreezeShort } from "./freeze/FreezeShort";
import { FREEZE_FRAMES } from "./freeze/timeline";
import { GtaLong } from "./gta/GtaLong";
import { GTA_FRAMES } from "./gta/timeline";
import { GpsLong } from "./gps/GpsLong";
import { GPS_FRAMES } from "./gps/timeline";
import { TruckLong } from "./truck/TruckLong";
import { TRUCK_FRAMES } from "./truck/timeline";
import { RaiseLong } from "./raise/RaiseLong";
import { RAISE_FRAMES } from "./raise/timeline";
import { MarginLong } from "./margin/MarginLong";
import { MARGIN_FRAMES } from "./margin/timeline";
import { CashLong } from "./cash/CashLong";
import { CASH_FRAMES } from "./cash/timeline";
import { DecoyShort } from "./decoy/DecoyShort";
import { DECOY_FRAMES } from "./decoy/timeline";
import { NineShort } from "./nine/NineShort";
import { NINE_FRAMES } from "./nine/timeline";
import { SpotShort } from "./spot/SpotShort";
import { SPOT_FRAMES } from "./spot/timeline";
import { ThreeShort } from "./three/ThreeShort";
import { THREE_FRAMES } from "./three/timeline";
import { ImpostorShort } from "./impostor/ImpostorShort";
import { IMPOSTOR_FRAMES } from "./impostor/timeline";
import { BiasLong } from "./bias/BiasLong";
import { BIAS_FRAMES } from "./bias/timeline";
import { CardShort } from "./card/CardShort";
import { CARD_FRAMES } from "./card/timeline";
import { PhoneShort } from "./phone/PhoneShort";
import { PHONE_FRAMES } from "./phone/timeline";
import { ShiverShort } from "./shiver/ShiverShort";
import { SHIVER_FRAMES } from "./shiver/timeline";
import { HeartsShort } from "./hearts/HeartsShort";
import { HEARTS_FRAMES } from "./hearts/timeline";
import { HiccupShort } from "./hiccup/HiccupShort";
import { HICCUP_FRAMES } from "./hiccup/timeline";
import { IceShort } from "./ice/IceShort";
import { ICE_FRAMES } from "./ice/timeline";
import { TimeLong } from "./long/TimeLong";
import { LONG_FRAMES } from "./long/timeline";
import { MetalShort } from "./metal/MetalShort";
import { METAL_FRAMES } from "./metal/timeline";
import { OctopusShort } from "./OctopusShort";
import { OnionShort } from "./onion/OnionShort";
import { ONION_FRAMES } from "./onion/timeline";
import { PopcornShort } from "./popcorn/PopcornShort";
import { POPCORN_FRAMES } from "./popcorn/timeline";
import { SleepLong } from "./sleeplong/SleepLong";
import { SLEEP_FRAMES } from "./sleeplong/timeline";
import { StomachShort } from "./stomach/StomachShort";
import { STOMACH_FRAMES } from "./stomach/timeline";
import { SunsetShort } from "./sunset/SunsetShort";
import { SUNSET_FRAMES } from "./sunset/timeline";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";
import { WrinkleShort } from "./wrinkle/WrinkleShort";
import { WRINKLE_FRAMES } from "./wrinkle/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OctopusShort"
        component={OctopusShort}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OctopusHearts"
        component={HeartsShort}
        durationInFrames={HEARTS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StomachShort"
        component={StomachShort}
        durationInFrames={STOMACH_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="IceShort"
        component={IceShort}
        durationInFrames={ICE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WrinkleShort"
        component={WrinkleShort}
        durationInFrames={WRINKLE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PopcornShort"
        component={PopcornShort}
        durationInFrames={POPCORN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OnionShort"
        component={OnionShort}
        durationInFrames={ONION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BreadShort"
        component={BreadShort}
        durationInFrames={BREAD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FreezeShort"
        component={FreezeShort}
        durationInFrames={FREEZE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HiccupShort"
        component={HiccupShort}
        durationInFrames={HICCUP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DecoyShort"
        component={DecoyShort}
        durationInFrames={DECOY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NineShort"
        component={NineShort}
        durationInFrames={NINE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SpotShort"
        component={SpotShort}
        durationInFrames={SPOT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ThreeShort"
        component={ThreeShort}
        durationInFrames={THREE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ImpostorShort"
        component={ImpostorShort}
        durationInFrames={IMPOSTOR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CardShort"
        component={CardShort}
        durationInFrames={CARD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PhoneShort"
        component={PhoneShort}
        durationInFrames={PHONE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ShiverShort"
        component={ShiverShort}
        durationInFrames={SHIVER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MetalShort"
        component={MetalShort}
        durationInFrames={METAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AutumnShort"
        component={AutumnShort}
        durationInFrames={AUTUMN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SunsetShort"
        component={SunsetShort}
        durationInFrames={SUNSET_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SleepLong"
        component={SleepLong}
        durationInFrames={SLEEP_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtaLong"
        component={GtaLong}
        durationInFrames={GTA_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="GpsLong"
        component={GpsLong}
        durationInFrames={GPS_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TruckLong"
        component={TruckLong}
        durationInFrames={TRUCK_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RaiseLong"
        component={RaiseLong}
        durationInFrames={RAISE_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="MarginLong"
        component={MarginLong}
        durationInFrames={MARGIN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="CashLong"
        component={CashLong}
        durationInFrames={CASH_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="BiasLong"
        component={BiasLong}
        durationInFrames={BIAS_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeLong"
        component={TimeLong}
        durationInFrames={LONG_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="BrandLogo"
        component={BrandLogo}
        durationInFrames={FPS}
        fps={FPS}
        width={800}
        height={800}
      />
      <Composition
        id="BrandBanner"
        component={BrandBanner}
        durationInFrames={FPS}
        fps={FPS}
        width={2560}
        height={1440}import React from "react";
import { Composition } from "remotion";
import { AutumnShort } from "./autumn/AutumnShort";
import { AUTUMN_FRAMES } from "./autumn/timeline";
import { BrandBanner, BrandLogo } from "./brand/Brand";
import { BreadShort } from "./bread/BreadShort";
import { BREAD_FRAMES } from "./bread/timeline";
import { FreezeShort } from "./freeze/FreezeShort";
import { FREEZE_FRAMES } from "./freeze/timeline";
import { GtaLong } from "./gta/GtaLong";
import { GTA_FRAMES } from "./gta/timeline";
import { GpsLong } from "./gps/GpsLong";
import { GPS_FRAMES } from "./gps/timeline";
import { TruckLong } from "./truck/TruckLong";
import { TRUCK_FRAMES } from "./truck/timeline";
import { RaiseLong } from "./raise/RaiseLong";
import { RAISE_FRAMES } from "./raise/timeline";
import { MarginLong } from "./margin/MarginLong";
import { MARGIN_FRAMES } from "./margin/timeline";
import { CashLong } from "./cash/CashLong";
import { CASH_FRAMES } from "./cash/timeline";
import { DecoyShort } from "./decoy/DecoyShort";
import { DECOY_FRAMES } from "./decoy/timeline";
import { NineShort } from "./nine/NineShort";
import { NINE_FRAMES } from "./nine/timeline";
import { SpotShort } from "./spot/SpotShort";
import { SPOT_FRAMES } from "./spot/timeline";
import { ThreeShort } from "./three/ThreeShort";
import { THREE_FRAMES } from "./three/timeline";
import { ImpostorShort } from "./impostor/ImpostorShort";
import { IMPOSTOR_FRAMES } from "./impostor/timeline";
import { BiasLong } from "./bias/BiasLong";
import { BIAS_FRAMES } from "./bias/timeline";
import { CardShort } from "./card/CardShort";
import { CARD_FRAMES } from "./card/timeline";
import { PhoneShort } from "./phone/PhoneShort";
import { PHONE_FRAMES } from "./phone/timeline";
import { ShiverShort } from "./shiver/ShiverShort";
import { SHIVER_FRAMES } from "./shiver/timeline";
import { HeartsShort } from "./hearts/HeartsShort";
import { HEARTS_FRAMES } from "./hearts/timeline";
import { HiccupShort } from "./hiccup/HiccupShort";
import { HICCUP_FRAMES } from "./hiccup/timeline";
import { IceShort } from "./ice/IceShort";
import { ICE_FRAMES } from "./ice/timeline";
import { TimeLong } from "./long/TimeLong";
import { LONG_FRAMES } from "./long/timeline";
import { MetalShort } from "./metal/MetalShort";
import { METAL_FRAMES } from "./metal/timeline";
import { OctopusShort } from "./OctopusShort";
import { OnionShort } from "./onion/OnionShort";
import { ONION_FRAMES } from "./onion/timeline";
import { PopcornShort } from "./popcorn/PopcornShort";
import { POPCORN_FRAMES } from "./popcorn/timeline";
import { SleepLong } from "./sleeplong/SleepLong";
import { SLEEP_FRAMES } from "./sleeplong/timeline";
import { StomachShort } from "./stomach/StomachShort";
import { STOMACH_FRAMES } from "./stomach/timeline";
import { SunsetShort } from "./sunset/SunsetShort";
import { SUNSET_FRAMES } from "./sunset/timeline";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";
import { WrinkleShort } from "./wrinkle/WrinkleShort";
import { WRINKLE_FRAMES } from "./wrinkle/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OctopusShort"
        component={OctopusShort}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OctopusHearts"
        component={HeartsShort}
        durationInFrames={HEARTS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StomachShort"
        component={StomachShort}
        durationInFrames={STOMACH_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="IceShort"
        component={IceShort}
        durationInFrames={ICE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WrinkleShort"
        component={WrinkleShort}
        durationInFrames={WRINKLE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PopcornShort"
        component={PopcornShort}
        durationInFrames={POPCORN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OnionShort"
        component={OnionShort}
        durationInFrames={ONION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BreadShort"
        component={BreadShort}
        durationInFrames={BREAD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FreezeShort"
        component={FreezeShort}
        durationInFrames={FREEZE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HiccupShort"
        component={HiccupShort}
        durationInFrames={HICCUP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DecoyShort"
        component={DecoyShort}
        durationInFrames={DECOY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NineShort"
        component={NineShort}
        durationInFrames={NINE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SpotShort"
        component={SpotShort}
        durationInFrames={SPOT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ThreeShort"
        component={ThreeShort}
        durationInFrames={THREE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ImpostorShort"
        component={ImpostorShort}
        durationInFrames={IMPOSTOR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CardShort"
        component={CardShort}
        durationInFrames={CARD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PhoneShort"
        component={PhoneShort}
        durationInFrames={PHONE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ShiverShort"
        component={ShiverShort}
        durationInFrames={SHIVER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MetalShort"
        component={MetalShort}
        durationInFrames={METAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AutumnShort"
        component={AutumnShort}
        durationInFrames={AUTUMN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SunsetShort"
        component={SunsetShort}
        durationInFrames={SUNSET_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SleepLong"
        component={SleepLong}
        durationInFrames={SLEEP_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtaLong"
        component={GtaLong}
        durationInFrames={GTA_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="GpsLong"
        component={GpsLong}
        durationInFrames={GPS_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TruckLong"
        component={TruckLong}
        durationInFrames={TRUCK_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RaiseLong"
        component={RaiseLong}
        durationInFrames={RAISE_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="MarginLong"
        component={MarginLong}
        durationInFrames={MARGIN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="CashLong"
        component={CashLong}
        durationInFrames={CASH_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="BiasLong"
        component={BiasLong}
        durationInFrames={BIAS_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeLong"
        component={TimeLong}
        durationInFrames={LONG_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="BrandLogo"
        component={BrandLogo}
        durationInFrames={FPS}
        fps={FPS}
        width={800}
        height={800}
      />
      <Composition
        id="BrandBanner"
        component={BrandBanner}
        durationInFrames={FPS}
        fps={FPS}
        width={2560}
        height={1440}
      />
    </>
  );
};
      />
    </>
  );
};
import React from "react";
import { Composition } from "remotion";
import { AutumnShort } from "./autumn/AutumnShort";
import { AUTUMN_FRAMES } from "./autumn/timeline";
import { BrandBanner, BrandLogo } from "./brand/Brand";
import { BreadShort } from "./bread/BreadShort";
import { BREAD_FRAMES } from "./bread/timeline";
import { FreezeShort } from "./freeze/FreezeShort";
import { FREEZE_FRAMES } from "./freeze/timeline";
import { GtaLong } from "./gta/GtaLong";
import { GTA_FRAMES } from "./gta/timeline";
import { GpsLong } from "./gps/GpsLong";
import { GPS_FRAMES } from "./gps/timeline";
import { TruckLong } from "./truck/TruckLong";
import { TRUCK_FRAMES } from "./truck/timeline";
import { RaiseLong } from "./raise/RaiseLong";
import { RAISE_FRAMES } from "./raise/timeline";
import { MarginLong } from "./margin/MarginLong";
import { MARGIN_FRAMES } from "./margin/timeline";
import { CashLong } from "./cash/CashLong";
import { CASH_FRAMES } from "./cash/timeline";
import { DecoyShort } from "./decoy/DecoyShort";
import { DECOY_FRAMES } from "./decoy/timeline";
import { NineShort } from "./nine/NineShort";
import { NINE_FRAMES } from "./nine/timeline";
import { SpotShort } from "./spot/SpotShort";
import { SPOT_FRAMES } from "./spot/timeline";
import { ThreeShort } from "./three/ThreeShort";
import { THREE_FRAMES } from "./three/timeline";
import { ImpostorShort } from "./impostor/ImpostorShort";
import { IMPOSTOR_FRAMES } from "./impostor/timeline";
import { BiasLong } from "./bias/BiasLong";
import { BIAS_FRAMES } from "./bias/timeline";
import { CardShort } from "./card/CardShort";
import { CARD_FRAMES } from "./card/timeline";
import { PhoneShort } from "./phone/PhoneShort";
import { PHONE_FRAMES } from "./phone/timeline";
import { HeartsShort } from "./hearts/HeartsShort";
import { HEARTS_FRAMES } from "./hearts/timeline";
import { HiccupShort } from "./hiccup/HiccupShort";
import { HICCUP_FRAMES } from "./hiccup/timeline";
import { IceShort } from "./ice/IceShort";
import { ICE_FRAMES } from "./ice/timeline";
import { TimeLong } from "./long/TimeLong";
import { LONG_FRAMES } from "./long/timeline";
import { MetalShort } from "./metal/MetalShort";
import { METAL_FRAMES } from "./metal/timeline";
import { OctopusShort } from "./OctopusShort";
import { OnionShort } from "./onion/OnionShort";
import { ONION_FRAMES } from "./onion/timeline";
import { PopcornShort } from "./popcorn/PopcornShort";
import { POPCORN_FRAMES } from "./popcorn/timeline";
import { SleepLong } from "./sleeplong/SleepLong";
import { SLEEP_FRAMES } from "./sleeplong/timeline";
import { StomachShort } from "./stomach/StomachShort";
import { STOMACH_FRAMES } from "./stomach/timeline";
import { SunsetShort } from "./sunset/SunsetShort";
import { SUNSET_FRAMES } from "./sunset/timeline";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";
import { WrinkleShort } from "./wrinkle/WrinkleShort";
import { WRINKLE_FRAMES } from "./wrinkle/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OctopusShort"
        component={OctopusShort}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OctopusHearts"
        component={HeartsShort}
        durationInFrames={HEARTS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StomachShort"
        component={StomachShort}
        durationInFrames={STOMACH_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="IceShort"
        component={IceShort}
        durationInFrames={ICE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WrinkleShort"
        component={WrinkleShort}
        durationInFrames={WRINKLE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PopcornShort"
        component={PopcornShort}
        durationInFrames={POPCORN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OnionShort"
        component={OnionShort}
        durationInFrames={ONION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BreadShort"
        component={BreadShort}
        durationInFrames={BREAD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FreezeShort"
        component={FreezeShort}
        durationInFrames={FREEZE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HiccupShort"
        component={HiccupShort}
        durationInFrames={HICCUP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DecoyShort"
        component={DecoyShort}
        durationInFrames={DECOY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NineShort"
        component={NineShort}
        durationInFrames={NINE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SpotShort"
        component={SpotShort}
        durationInFrames={SPOT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ThreeShort"
        component={ThreeShort}
        durationInFrames={THREE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ImpostorShort"
        component={ImpostorShort}
        durationInFrames={IMPOSTOR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CardShort"
        component={CardShort}
        durationInFrames={CARD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PhoneShort"
        component={PhoneShort}
        durationInFrames={PHONE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MetalShort"
        component={MetalShort}
        durationInFrames={METAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AutumnShort"
        component={AutumnShort}
        durationInFrames={AUTUMN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SunsetShort"
        component={SunsetShort}
        durationInFrames={SUNSET_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SleepLong"
        component={SleepLong}
        durationInFrames={SLEEP_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtaLong"
        component={GtaLong}
        durationInFrames={GTA_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="GpsLong"
        component={GpsLong}
        durationInFrames={GPS_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TruckLong"
        component={TruckLong}
        durationInFrames={TRUCK_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RaiseLong"
        component={RaiseLong}
        durationInFrames={RAISE_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="MarginLong"
        component={MarginLong}
        durationInFrames={MARGIN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="CashLong"
        component={CashLong}
        durationInFrames={CASH_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="BiasLong"
        component={BiasLong}
        durationInFrames={BIAS_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TimeLong"
        component={TimeLong}
        durationInFrames={LONG_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="BrandLogo"
        component={BrandLogo}
        durationInFrames={FPS}
        fps={FPS}
        width={800}
        height={800}
      />
      <Composition
        id="BrandBanner"
        component={BrandBanner}
        durationInFrames={FPS}
        fps={FPS}
        width={2560}
        height={1440}
      />
    </>
  );
};
