interface DoomLogoProps {
  finishing: boolean;
}

const DoomLogo = ({ finishing }: DoomLogoProps) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 577 432"
    className="w-full"
  >
    <defs>
      <mask id="doom-logo-drawing" maskUnits="userSpaceOnUse" x="0" y="0" width="577" height="432">
        <g fill="none" stroke="white" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round">
          <path
            className="doom-logo-stroke"
            pathLength="1"
            d="M202 123 C180 112 173 75 187 32 C153 68 130 103 129 146 C126 165 130 184 135 198 C127 220 128 245 136 268 C155 328 215 362 279 363 C344 364 399 334 419 279 C434 240 425 198 411 166 C413 121 388 66 354 32 C361 57 346 92 324 115 C284 101 241 100 202 123"
          />
          <path
            className="doom-logo-stroke"
            pathLength="1"
            d="M133 217 C146 229 158 240 174 250 L145 290 L174 250 L185 329 L174 250 C188 259 202 268 218 275 L185 329 L218 275 L241 354 L218 275 C235 281 253 287 274 290 L241 354 L274 290 L303 359 L274 290 C292 291 309 290 324 286 L303 359 L324 286 L370 335 L324 286 C344 283 361 279 377 274 L370 335 L377 274 L405 302 L377 274 L417 271 L377 274 C396 262 411 249 421 231"
          />
          <path
            className="doom-logo-stroke"
            pathLength="1"
            d="M165 147 L163 190 L165 147 C190 161 204 187 203 216 C202 231 194 244 180 251 L158 238 L157 207 L158 238 L180 251 C190 257 200 262 211 266 C199 253 199 226 207 211 C215 195 232 190 245 197 C261 205 266 224 264 240 C262 260 250 274 235 276 C224 276 216 270 211 266 C218 250 227 231 241 211 L225 214 L251 257 L241 240 L225 260 L241 240 L251 257 L225 214 L241 211 C255 215 264 224 266 237 C268 256 277 272 289 281 C306 292 326 281 337 260 C346 241 344 210 335 192 C325 171 306 172 296 180 C280 190 273 210 273 229 C273 253 279 271 289 281 C295 276 297 266 297 257 L297 195 L297 257 L297 232 L314 261 L313 188 L314 261 C327 269 342 278 352 279 L336 170 L363 199 L372 138 L411 248"
          />
        </g>
      </mask>
    </defs>
    <image
      href="/artists/paul-doom/DooM_Monster_Logo.png"
      width="577"
      height="432"
      mask="url(#doom-logo-drawing)"
      className="invert"
    />
    <image
      href="/artists/paul-doom/DooM_Monster_Logo.png"
      width="577"
      height="432"
      className={`invert transition-opacity duration-[400ms] motion-reduce:opacity-100 motion-reduce:transition-none ${finishing ? "opacity-100" : "opacity-0"}`}
    />
  </svg>
);

export default DoomLogo;
