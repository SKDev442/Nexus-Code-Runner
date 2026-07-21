const sampleCodes = {
  C: `#include <stdio.h>

int main() {
    printf("Hello, Nexus!");
    return 0;
}`,

  "C++": `#include <iostream>

int main() {
    std::cout << "Hello, Nexus!";
    return 0;
}`,

  Java: `class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Nexus!");
    }
}`,

  Python: `print("Hello, Nexus!")`,

  JavaScript: `console.log("Hello, Nexus!");`
};

export default sampleCodes;