import { base_info_customer } from "@/generated/client";
import { prisma } from "@/libs/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET
export async function GET(request: NextRequest) {
  try {
    console.log("API 호출 시작");
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");

    if (id) {
      // 단일 고객사 조회
      console.log("단일 고객사 조회:", id);
      const customer = await prisma.base_info_customer.findUnique({
        where: { id: BigInt(id) },
      });

      if (!customer) {
        return NextResponse.json(
          { error: "고객사을 찾을 수 없습니다." },
          { status: 404 }
        );
      }

      return NextResponse.json({
        ...customer,
        id: customer.id.toString(),
      });
    } else {
      // 전체 고객사 목록 조회
      console.log("전체 고객사 목록 조회 시작");
      const customers = await prisma.base_info_customer.findMany({
        orderBy: { id: "desc" },
      });
      console.log("조회된 고객사 수:", customers.length);

      return NextResponse.json(
        customers.map((customer: base_info_customer) => ({
          ...customer,
          id: customer.id.toString(),
        }))
      );
    }
  } catch (error) {
    console.error("고객사 조회 오류 상세:", error);
    console.error(
      "에러 스택:",
      error instanceof Error ? error.stack : "스택 없음"
    );
    return NextResponse.json(
      {
        error: "고객사 조회에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// POST - 새 고객사 생성
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newCustomer = await prisma.base_info_customer.create({
      data: {
        account_number: body.account_number,
        address: body.address,
        business_number: body.business_number,
        contact: body.contact,
        customer_name: body.customer_name,
        department_name: body.department_name,
        division: body.division,
        fax: body.fax,
        manager: body.manager,
        name: body.name,
        phone_number: body.phone_number,
        position: body.position,
        representative_name: body.representative_name,
        is_active: body.is_active ?? 1,
      },
    });

    return NextResponse.json(
      {
        ...newCustomer,
        id: newCustomer.id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("고객사 생성 오류:", error);
    return NextResponse.json(
      { error: "고객사 생성에 실패했습니다." },
      { status: 500 }
    );
  }
}

// PUT - 고객사 정보 수정
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { error: "고객사 ID가 필요합니다." },
        { status: 400 }
      );
    }

    const updatedCustomer = await prisma.base_info_customer.update({
      where: { id: BigInt(id) },
      data: updateData,
    });

    return NextResponse.json({
      ...updatedCustomer,
      id: updatedCustomer.id.toString(),
    });
  } catch (error: any) {
    console.error("고객사 수정 오류:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "고객사를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: "고객사 수정에 실패했습니다." },
      { status: 500 }
    );
  }
}

// DELETE - 고객사 삭제
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "고객사 ID가 필요합니다." },
        { status: 400 }
      );
    }

    await prisma.base_info_customer.delete({
      where: { id: BigInt(id) },
    });

    return NextResponse.json(
      { message: "고객사이 성공적으로 삭제되었습니다." },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("고객사 삭제 오류:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "고객사를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: "고객사 삭제에 실패했습니다." },
      { status: 500 }
    );
  }
}
