#include <cstdio>
#include <ostream>
#include <time.h>
#include <iostream>

void Expiration (void)
{
    struct tm *current_date_hour;
    time_t hours;

    time(&hours);
    current_date_hour = localtime(&hours);
    std::cout << current_date_hour ->tm_hour<<":"<<current_date_hour ->tm_min<< std::endl;
    std::cout << current_date_hour ->tm_mday << std::endl;
}
int main(void)
{
  std::cout << "hours: ",Expiration();
  std::cout << "Data: ", Expiration();
}
