#include <catch2/catch_all.hpp>
#include <vector>
#include <string>

TEST_CASE("String vector operations", "[unit][string]") {
    std::vector<std::string> words = {"hello", "world", "bazel", "catch2"};

    SECTION("Find element") {
        auto it = std::find(words.begin(), words.end(), "bazel");
        REQUIRE(it != words.end());
    }

    SECTION("Count elements") {
        REQUIRE(words.size() == 4);
    }

    SECTION("Modify elements") {
        words[0] = "hi";
        REQUIRE(words[0] == "hi");
    }
}

TEST_CASE("Integer vector sorting", "[unit][algorithm]") {
    std::vector<int> numbers = {5, 2, 8, 1, 9, 3};

    SECTION("Sort ascending") {
        std::sort(numbers.begin(), numbers.end());
        REQUIRE(numbers[0] == 1);
        REQUIRE(numbers.back() == 9);
    }

    SECTION("Sort descending") {
        std::sort(numbers.rbegin(), numbers.rend());
        REQUIRE(numbers[0] == 9);
        REQUIRE(numbers.back() == 1);
    }
}

TEST_CASE("API response parsing", "[integration][api]") {
    std::string response = R"({"status":"success","code":200})";

    SECTION("Check status") {
        REQUIRE(response.find("success") != std::string::npos);
    }

    SECTION("Check code") {
        REQUIRE(response.find("200") != std::string::npos);
    }
}

TEST_CASE("Database connection simulation", "[integration][database]") {
    bool connected = true;
    int rows_affected = 5;

    SECTION("Connection check") {
        REQUIRE(connected == true);
    }

    SECTION("Query execution") {
        REQUIRE(rows_affected > 0);
    }
}

TEST_CASE("Slow operation simulation", "[integration][slow]") {
    int result = 0;
    for (int i = 0; i < 1000000; i++) {
        result += i % 10;
    }
    REQUIRE(result >= 0);
}
