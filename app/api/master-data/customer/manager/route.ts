import { prisma } from "@/libs/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET - 특정 고객사의 담당자 목록 조회 또는 전체 담당자 조회
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const customerId = searchParams.get("customer_id");

    if (customerId) {
      // 특정 고객사의 담당자 목록 조회
      const managers = await prisma.base_info_customer_manager.findMany({
        where: { customer_id: BigInt(customerId) },
        orderBy: { id: "desc" },
      });

      return NextResponse.json(
        managers.map((manager: any) => ({
          ...manager,
          id: manager.id.toString(),
          customer_id: manager.customer_id.toString(),
        }))
      );
    }
  } catch (error) {
    console.error("담당자 조회 오류:", error);
    return NextResponse.json(
      {
        error: "담당자 조회에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// POST - 새 담당자 생성
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.customer_id) {
      return NextResponse.json(
        { error: "고객사 ID가 필요합니다." },
        { status: 400 }
      );
    }

    if (!body.name) {
      return NextResponse.json(
        { error: "담당자명이 필요합니다." },
        { status: 400 }
      );
    }

    const newManager = await prisma.base_info_customer_manager.create({
      data: {
        customer_id: BigInt(body.customer_id),
        name: body.name,
        department_name: body.department_name || null,
        position: body.position || null,
        phone_number: body.phone_number || null,
        email: body.email || null,
      },
    });

    return NextResponse.json(
      {
        ...newManager,
        id: newManager.id.toString(),
        customer_id: newManager.customer_id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("담당자 생성 오류:", error);
    return NextResponse.json(
      {
        error: "담당자 생성에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// PUT - 담당자 정보 수정
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { error: "담당자 ID가 필요합니다." },
        { status: 400 }
      );
    }

    // BigInt 필드 변환
    if (updateData.customer_id) {
      updateData.customer_id = BigInt(updateData.customer_id);
    }

    const updatedManager = await prisma.base_info_customer_manager.update({
      where: { id: BigInt(id) },
      data: updateData,
    });

    return NextResponse.json({
      ...updatedManager,
      id: updatedManager.id.toString(),
      customer_id: updatedManager.customer_id.toString(),
    });
  } catch (error: any) {
    console.error("담당자 수정 오류:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "담당자를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        error: "담당자 수정에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// DELETE - 담당자 삭제
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "담당자 ID가 필요합니다." },
        { status: 400 }
      );
    }

    await prisma.base_info_customer_manager.delete({
      where: { id: BigInt(id) },
    });

    return NextResponse.json(
      { message: "담당자가 성공적으로 삭제되었습니다." },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("담당자 삭제 오류:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "담당자를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        error: "담당자 삭제에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
