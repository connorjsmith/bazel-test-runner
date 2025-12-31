#include <catch2/catch_all.hpp>
#include <string>

TEST_CASE("Basic string operations", "") {
    std::string str = "Hello, World!";

    SECTION("String length") {
        REQUIRE(str.length() == 13);
    }

    SECTION("String contains") {
        REQUIRE(str.find("World") != std::string::npos);
    }
}

TEST_CASE("Basic arithmetic", "") {
    int a = 5;
    int b = 10;

    REQUIRE(a + b == 15);
    REQUIRE(b - a == 5);
    REQUIRE(a * b == 50);
    REQUIRE(b / a == 2);
}

TEST_CASE("Boolean operations", "") {
    REQUIRE(true == true);
    REQUIRE(false == false);
    REQUIRE(true != false);
}
