#include <catch2/catch_all.hpp>
#include <cmath>

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

TEST_CASE("Factorial calculations", "[math]") {
    REQUIRE(factorial(1) == 1);
    REQUIRE(factorial(2) == 2);
    REQUIRE(factorial(3) == 6);
    REQUIRE(factorial(5) == 120);
}

TEST_CASE("Basic arithmetic operations", "[arithmetic]") {
    SECTION("Addition") {
        REQUIRE(2 + 3 == 5);
        REQUIRE(10 + 20 == 30);
    }

    SECTION("Multiplication") {
        REQUIRE(3 * 4 == 12);
        REQUIRE(5 * 5 == 25);
    }
}

TEST_CASE("Geometry area calculations", "[geometry]") {
    SECTION("Rectangle area") {
        int width = 5;
        int height = 10;
        REQUIRE(width * height == 50);
    }
}
