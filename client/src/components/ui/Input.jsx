import React from 'react';

const Input = React.forwardRef(({ label, error, hint, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-neutral-900 mb-2">
          {label}
          {props.required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
          error
            ? 'border-error focus:ring-error/20'
            : 'border-neutral-300 focus:ring-primary-500/20'
        }`}
        {...props}
      />
      {hint && !error && <p className="text-xs text-neutral-500 mt-1">{hint}</p>}
      {error && <p className="text-xs text-error mt-1">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
