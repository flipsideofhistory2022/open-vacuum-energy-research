#include <iostream>
#include <cmath>
#include <iomanip>
int main(){double maxerr=0;int imax=0,neg=0,maxchange=0,maxfloatdiff=0;for(int n=0;n<1024;n++){int y=n*(3300/1024)*1.07527;int yfloat=n*(3300.0/1024)*1.07527;int avr=(n*(3300/1024))*1.07527f;double e=std::abs(y-n*(3300.0/1024));if(e>maxerr){maxerr=e;imax=n;}neg+=y<0;maxchange=std::max(maxchange,std::abs(yfloat-y));maxfloatdiff=std::max(maxfloatdiff,std::abs(avr-y));}std::cout<<std::setprecision(12)<<"max_nominal_error_mV="<<maxerr<<" code="<<imax<<" negative_codes="<<neg<<" max_change_naive_fix_mV="<<maxchange<<" max_float_double_difference_mV="<<maxfloatdiff<<"\n";return !(neg==0&&maxchange==245&&maxfloatdiff==0&&imax==1023);}
