"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Building2, User, Mail, Phone, FileText } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { ClientInfo } from '@/types/estimate'

interface ClientInfoStepProps {
  clientInfo?: ClientInfo
  onUpdate: (info: ClientInfo | undefined) => void
}

export default function ClientInfoStep({
  clientInfo,
  onUpdate,
}: ClientInfoStepProps) {
  const [formData, setFormData] = useState<ClientInfo>({
    companyName: clientInfo?.companyName || '',
    contactName: clientInfo?.contactName || '',
    email: clientInfo?.email || '',
    phone: clientInfo?.phone || '',
    projectName: clientInfo?.projectName || '',
    projectDescription: clientInfo?.projectDescription || '',
  })

  useEffect(() => {
    // 필수 필드가 채워지면 업데이트
    if (formData.contactName && formData.email) {
      onUpdate(formData)
    } else if (!formData.contactName && !formData.email) {
      onUpdate(undefined)
    }
  }, [formData, onUpdate])

  const handleChange = (field: keyof ClientInfo, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          고객 정보를 입력해주세요
        </h2>
        <p className="text-gray-400">
          견적서에 포함될 정보입니다. 선택 사항이므로 건너뛸 수 있습니다.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 rounded-xl p-6 md:p-8 border border-white/10 space-y-6"
        >
          {/* 회사명 */}
          <div className="space-y-2">
            <Label htmlFor="companyName" className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-400" />
              회사명 (선택)
            </Label>
            <Input
              id="companyName"
              placeholder="(주)ABC 테크놀로지"
              value={formData.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              className="bg-white/5 border-white/10"
            />
          </div>

          {/* 담당자명 */}
          <div className="space-y-2">
            <Label htmlFor="contactName" className="flex items-center gap-2">
              <User className="w-4 h-4 text-blue-400" />
              담당자명 *
            </Label>
            <Input
              id="contactName"
              placeholder="홍길동"
              value={formData.contactName}
              onChange={(e) => handleChange('contactName', e.target.value)}
              className="bg-white/5 border-white/10"
              required
            />
          </div>

          {/* 이메일 */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-400" />
              이메일 *
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="hong@example.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="bg-white/5 border-white/10"
              required
            />
          </div>

          {/* 연락처 */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-400" />
              연락처 (선택)
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="010-1234-5678"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="bg-white/5 border-white/10"
            />
          </div>

          {/* 프로젝트명 */}
          <div className="space-y-2">
            <Label htmlFor="projectName" className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-400" />
              프로젝트명 (선택)
            </Label>
            <Input
              id="projectName"
              placeholder="배달 서비스 플랫폼"
              value={formData.projectName}
              onChange={(e) => handleChange('projectName', e.target.value)}
              className="bg-white/5 border-white/10"
            />
          </div>

          {/* 프로젝트 설명 */}
          <div className="space-y-2">
            <Label htmlFor="projectDescription" className="flex items-center gap-2">
              프로젝트 설명 (선택)
            </Label>
            <Textarea
              id="projectDescription"
              placeholder="프로젝트에 대한 간단한 설명을 입력해주세요..."
              value={formData.projectDescription}
              onChange={(e) => handleChange('projectDescription', e.target.value)}
              className="bg-white/5 border-white/10 min-h-[100px]"
              rows={4}
            />
          </div>

          {/* 필수 입력 안내 */}
          <p className="text-xs text-gray-500 pt-4 border-t border-white/10">
            * 표시된 항목은 필수 입력 사항입니다. 입력하지 않으면 견적서에 고객 정보가 포함되지 않습니다.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
