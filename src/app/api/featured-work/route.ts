import { NextResponse } from "next/server";

const featureWork = [
    {
        title: "Active Directory Information Synchronization System",
        description: "Active Directory 인사정보 연동 시스템 (ADIS)은 MariaDB의 부서 및 직원 정보를 기준으로 Active Directory를 자동으로 구축하고 동기화하는 시스템입니다.",
        roles: ["Full-stack Developer"],
        image: "/images/feature-work/adis-main-image.png"
    },
    {
        title: "Approval Workflow API",
        description: "승인 워크플로우 API (Approval-API)는 Spring Boot와 MyBatis로 구현한 순차 결재 API입니다. JWT로 사용자를 식별한 뒤 승인 요청을 생성하고, 결재선 순서대로 승인·반려·취소를 처리하며, 요청자와 결재선에 포함된 사용자만 조회할 수 있습니다.",
        roles: ["Backend Developer"],
        image: "/images/feature-work/approval-api-diagram.png",
        url: "https://github.com/bookmole511/Approval-API"
    }
]

export const GET = async () => {
    return NextResponse.json({
        featureWork
    });
};