---
path: "/blog/my-second-post"
date: "2020-06-05"
title: "My second blog post"
isPublished: true
tags:
  - React
  - TypeScript
---

Etiam euismod metus non urna ullamcorper tincidunt. Duis dolor ex, luctus id sapien eget, pulvinar aliquet mauris. Maecenas hendrerit mollis purus et auctor. Nunc euismod porttitor urna. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Morbi euismod nibh vitae elementum dignissim. Nulla sit amet eleifend mauris, ac tempus nisi. Nam ullamcorper dapibus justo eget facilisis. Sed non imperdiet libero, et laoreet enim. Morbi pulvinar, magna nec finibus dignissim, ligula purus scelerisque nisl, eget blandit diam justo vitae leo. Vestibulum diam sapien, dapibus in lacus ac, vestibulum consequat tellus. Sed nec ex eu nisl imperdiet convallis.

# Welcome to my second blog post

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eget turpis magna. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi. Praesent malesuada quis risus dictum vestibulum. Quisque vel efficitur lacus. Suspendisse potenti. Phasellus volutpat, elit nec ultricies vehicula, dui erat euismod urna, luctus ultrices elit lectus nec orci. Integer bibendum laoreet auctor. Pellentesque finibus ligula non justo pulvinar tincidunt.

Etiam sit amet tellus justo. Suspendisse potenti. Aenean at laoreet ipsum, ut dignissim sapien. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vestibulum eget porta tortor. Aliquam scelerisque eros nibh. Duis nec diam a lorem porta malesuada a quis urna. Curabitur ac leo faucibus, pulvinar purus id, consequat risus. Pellentesque rhoncus lacus ut aliquet vulputate. Duis mollis nec nisl id elementum.

```ts
export default class Test {
  constructor(private readonly name: string) {

  }

  public printName() {
    console.log(`Hello ${this.name}`);
  }
}

const t = new Test('world!');
t.printName();
```