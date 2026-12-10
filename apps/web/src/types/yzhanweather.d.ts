declare module "yzhanweather" {
  export default class YZhanWeather {
    wrapper: HTMLDivElement;
    container: HTMLDivElement;
    run(type: "sakura", options?: { maxDuration?: number }): void;
    destory(): void;
  }
}
