import AnimatedBackground from "./_components/animatedBackground";
import LoginForm from "./login_form";

export default function Page() {
  return (
    <div className="w-screen h-screen relative flex">
      <div className="w-[80%] bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 h-fit my-auto flex justify-end">
          <div className="w-75 mr-12 flex flex-col">
            {/* 로고 */}

            <div className=" mb-6">
              <div className="text-3xl font-bold text-gray-800 mb-2">
                로그인
              </div>
              <div className="text-gray-600 text-sm leading-relaxed">
                동영엔터프라이즈 MES에 오신것을 환영합니다.
              </div>
            </div>
            <div className="space-y-4">
              <LoginForm />
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200/50">
              <div className="text-center text-xs text-gray-500">
                © 2026 Gamsoft, Inc. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-linear-to-br from-brand-primary-light to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 h-fit my-auto ml-12 w-125">
          <div className="text-5xl text-gray-200 font-bold">
            동영엔터프라이즈
          </div>
          {/* <div className="text-5xl text-gray-200 font-bold">
            제이티아이에관한내용
          </div> */}
          <div className="text-md text-cyan-100 mt-4">
            동영엔터프라이즈는 산업용 강화플라스틱 성형제품 전문 제조업체입니다.
          </div>

          <div className="text-md text-cyan-100 mt-4">
            플라스틱 제품 제조, 기계설비 공사, 화학플랜트, 기계조립설치 등
            다양한 분야의 전문 기술력을 보유하고 있으며, 체계적인 MES 시스템을
            통해 생산성과 품질을 동시에 관리합니다.
          </div>
        </div>

        <AnimatedBackground />
      </div>
    </div>
  );
}
