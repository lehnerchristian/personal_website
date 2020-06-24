---
path: "/blog/my-first-post"
date: "2020-06-04"
title: "My first blog post"
isPublished: true
---

# Welcome to my first blog post

My first post!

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